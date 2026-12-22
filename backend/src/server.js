import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { Server } from 'socket.io';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const prisma = new PrismaClient();
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' } });
app.use(helmet()); app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' })); app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 60_000, limit: 120 }));
const secret = process.env.JWT_SECRET || 'dev-only-change-me';
const sign = u => jwt.sign({ sub:u.id, role:u.role, name:u.name }, secret, { expiresIn:'12h' });
const auth = (req,res,next) => { try { const token=(req.headers.authorization||'').replace(/^Bearer\s+/,''); req.user=jwt.verify(token,secret); next(); } catch { res.status(401).json({error:'Authentication required'}); } };
const allow = (...roles) => (req,res,next) => roles.includes(req.user.role) ? next() : res.status(403).json({error:'Insufficient role'});
const fail = (res,e) => { console.error(e); res.status(500).json({error:'Server error'}); };
app.get('/api/health', async (_req,res)=>res.json({ok:true,service:'campus-loop-api'}));
app.post('/api/auth/register', async (req,res)=>{ try { const d=z.object({name:z.string().min(2),email:z.string().email(),password:z.string().min(8),role:z.enum(['STUDENT','MERCHANT']).default('STUDENT')}).parse(req.body); const exists=await prisma.user.findUnique({where:{email:d.email.toLowerCase()}}); if(exists)return res.status(409).json({error:'Email already registered'}); const user=await prisma.user.create({data:{name:d.name,email:d.email.toLowerCase(),passwordHash:await bcrypt.hash(d.password,12),role:d.role}}); res.status(201).json({token:sign(user),user:{id:user.id,name:user.name,email:user.email,role:user.role}}); } catch(e){ if(e.name==='ZodError')return res.status(400).json({error:e.issues[0].message}); fail(res,e); }});
app.post('/api/auth/login', async(req,res)=>{try{const d=z.object({email:z.string().email(),password:z.string()}).parse(req.body);const u=await prisma.user.findUnique({where:{email:d.email.toLowerCase()}});if(!u||!await bcrypt.compare(d.password,u.passwordHash))return res.status(401).json({error:'Invalid email or password'});res.json({token:sign(u),user:{id:u.id,name:u.name,email:u.email,role:u.role}})}catch(e){if(e.name==='ZodError')return res.status(400).json({error:e.issues[0].message});fail(res,e)}});
app.get('/api/campus',auth,async(_req,res)=>{try{res.json(await prisma.campus.findMany({include:{zones:true}}))}catch(e){fail(res,e)}});
app.get('/api/menu',auth,async(req,res)=>{try{const items=await prisma.menuItem.findMany({where:{active:true,merchant:{active:true}},include:{merchant:true}});res.json(items)}catch(e){fail(res,e)}});
app.get('/api/requests/mine',auth,allow('STUDENT'),async(req,res)=>{try{res.json(await prisma.mealRequest.findMany({where:{studentId:req.user.sub},include:{menuItem:true,batch:true},orderBy:{createdAt:'desc'}}))}catch(e){fail(res,e)}});
app.post('/api/requests',auth,allow('STUDENT'),async(req,res)=>{try{const d=z.object({menuItemId:z.string(),zoneId:z.string(),budget:z.number().int().positive(),quantity:z.number().int().min(1).max(10),window:z.string().min(3)}).parse(req.body);const item=await prisma.menuItem.findUnique({where:{id:d.menuItemId}});if(!item||!item.active)return res.status(404).json({error:'Menu item unavailable'});const r=await prisma.mealRequest.create({data:{...d,studentId:req.user.sub}});io.emit('request:created',{id:r.id});res.status(201).json(r)}catch(e){if(e.name==='ZodError')return res.status(400).json({error:e.issues[0].message});fail(res,e)}});
app.get('/api/merchant/items',auth,allow('MERCHANT','ADMIN'),async(req,res)=>{try{const m=await prisma.merchant.findFirst({where:{ownerId:req.user.sub},include:{items:true}});res.json(m?.items||[])}catch(e){fail(res,e)}});
app.patch('/api/merchant/items/:id',auth,allow('MERCHANT','ADMIN'),async(req,res)=>{try{const d=z.object({stock:z.number().int().min(0).optional(),capacity:z.number().int().min(0).optional(),minPrice:z.number().int().min(1).optional(),availableWindow:z.string().optional(),active:z.boolean().optional()}).parse(req.body);const item=await prisma.menuItem.findUnique({where:{id:req.params.id},include:{merchant:true}});if(!item)return res.status(404).json({error:'Item not found'});if(req.user.role!=='ADMIN'&&item.merchant.ownerId!==req.user.sub)return res.status(403).json({error:'Not your merchant item'});const updated=await prisma.menuItem.update({where:{id:item.id},data:d});io.emit('merchant:inventory-updated',{itemId:item.id});res.json(updated)}catch(e){if(e.name==='ZodError')return res.status(400).json({error:e.issues[0].message});fail(res,e)}});
app.get('/api/ops/summary',auth,allow('ADMIN'),async(_req,res)=>{try{const [requests,batches,orders,gmv]=await Promise.all([prisma.mealRequest.count(),prisma.batch.count(),prisma.order.count(),prisma.order.aggregate({_sum:{totalAmount:true}})]);res.json({requests,batches,orders,gmv:gmv._sum.totalAmount||0})}catch(e){fail(res,e)}});
app.post('/api/ops/match',auth,allow('ADMIN'),async(_req,res)=>{try{
 const pending=await prisma.mealRequest.findMany({where:{status:'PENDING'},include:{menuItem:true,zone:true,student:true}});const groups=new Map();for(const r of pending){const k=[r.menuItemId,r.zoneId,r.window].join('|');groups.set(k,[...(groups.get(k)||[]),r]);}const results=[];
 for(const group of groups.values()){
  const item=group[0].menuItem;let selected=group;let optimizerUsed=false;
  try{const response=await fetch(`${process.env.OPTIMIZER_URL||'http://127.0.0.1:8000'}/optimise`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({merchant_id:item.merchantId,menu_item_id:item.id,price:item.minPrice,stock:item.stock,capacity:item.capacity,min_batch:3,requests:group.map(r=>({id:r.id,quantity:r.quantity,budget:r.budget}))})});if(response.ok){const decision=await response.json();optimizerUsed=true;selected=group.filter(r=>decision.selected_request_ids.includes(r.id));if(!decision.feasible){results.push({status:'REJECTED',reason:decision.reason,quantity:group.reduce((s,r)=>s+r.quantity,0),optimizerUsed});continue;}}}catch{/* deterministic backend checks remain available if optimiser is offline */}
  const qty=selected.reduce((s,r)=>s+r.quantity,0);if(qty<3){results.push({status:'REJECTED',reason:'Minimum batch is 3 units or no budget-compatible allocation',quantity:qty,optimizerUsed});continue;}if(item.stock<qty||item.capacity<qty){results.push({status:'REJECTED',reason:item.stock<qty?'Insufficient stock':'Insufficient capacity',quantity:qty,optimizerUsed});continue;}
  const batch=await prisma.$transaction(async tx=>{const fresh=await tx.menuItem.findUnique({where:{id:item.id}});if(fresh.stock<qty||fresh.capacity<qty)throw new Error('Inventory changed during matching; rerun engine');const b=await tx.batch.create({data:{merchantId:item.merchantId,menuItemId:item.id,zoneId:selected[0].zoneId,window:selected[0].window,quantity:qty,price:fresh.minPrice,requests:{connect:selected.map(r=>({id:r.id}))}}});await tx.menuItem.update({where:{id:item.id},data:{stock:{decrement:qty},capacity:{decrement:qty}}});await tx.mealRequest.updateMany({where:{id:{in:selected.map(r=>r.id)}},data:{status:'OFFERED'}});return b;});results.push({status:'OFFERED',batch,optimizerUsed});
 }
 io.emit('batch:updated');res.json({evaluated:groups.size,results});
 }catch(e){if(e.name==='ZodError')return res.status(400).json({error:e.issues[0].message});res.status(409).json({error:e.message||'Matching failed'});}});
app.post('/api/batches/:id/confirm',auth,allow('STUDENT'),async(req,res)=>{try{
 const batch=await prisma.batch.findUnique({where:{id:req.params.id},include:{requests:true}});if(!batch||!['OFFERED','CONFIRMED'].includes(batch.status))return res.status(404).json({error:'Offer unavailable'});const own=batch.requests.filter(r=>r.studentId===req.user.sub&&r.status==='OFFERED');if(!own.length)return res.status(403).json({error:'No unconfirmed request in this batch'});
 const order=await prisma.$transaction(async tx=>{await tx.mealRequest.updateMany({where:{id:{in:own.map(r=>r.id)},studentId:req.user.sub,status:'OFFERED'},data:{status:'CONFIRMED'}});const remaining=await tx.mealRequest.count({where:{batchId:batch.id,status:'OFFERED'}});if(remaining===0)await tx.batch.update({where:{id:batch.id},data:{status:'CONFIRMED'}});return tx.order.create({data:{studentId:req.user.sub,batchId:batch.id,quantity:own.reduce((s,r)=>s+r.quantity,0),totalAmount:own.reduce((s,r)=>s+r.quantity,0)*batch.price}})});io.emit('order:confirmed',{orderId:order.id});res.status(201).json(order);
 }catch(e){res.status(409).json({error:e.message})}});
app.get('/api/ops/batches',auth,allow('ADMIN'),async(_req,res)=>{try{res.json(await prisma.batch.findMany({include:{merchant:true,menuItem:true,requests:true},orderBy:{createdAt:'desc'}}))}catch(e){fail(res,e)}});
const port=Number(process.env.PORT||4000);server.listen(port,()=>console.log(`Campus Loop API listening on ${port}`));
process.on('SIGINT',async()=>{await prisma.$disconnect();server.close(()=>process.exit(0));});
