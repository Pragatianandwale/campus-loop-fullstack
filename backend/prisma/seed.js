import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const p=new PrismaClient();
const campus=await p.campus.upsert({where:{id:'campus-demo'},update:{},create:{id:'campus-demo',name:'Demo Engineering College',city:'Pune'}});
const zones={};for(const name of ['Hostel A','Hostel B','Academic Block'])zones[name]=await p.zone.upsert({where:{id:`zone-${name.toLowerCase().replaceAll(' ','-')}`},update:{},create:{id:`zone-${name.toLowerCase().replaceAll(' ','-')}`,name,campusId:campus.id}});
const adminHash=await bcrypt.hash('Admin123!',10);await p.user.upsert({where:{email:'admin@campusloop.demo'},update:{},create:{name:'Campus Operations',email:'admin@campusloop.demo',passwordHash:adminHash,role:'ADMIN',campusId:campus.id}});
const merchantData=[['Green Bowl Kitchen','Poha',45,30,25,'8:00–8:30 PM','Hostel A'],['South Corner','Idli',50,30,25,'8:30–9:00 PM','Hostel B'],['Campus Tiffin Hub','Veg thali',75,30,25,'9:00–9:30 PM','Academic Block'],['Vada Pav Point','Vada pav',25,40,35,'8:00–8:30 PM','Hostel A']];
for(let i=0;i<merchantData.length;i++){const [name,meal,minPrice,stock,capacity,availableWindow,zoneName]=merchantData[i];const email=`merchant${i+1}@campusloop.demo`;const u=await p.user.upsert({where:{email},update:{},create:{name,email,passwordHash:await bcrypt.hash('Merchant123!',10),role:'MERCHANT',campusId:campus.id}});let m=await p.merchant.findFirst({where:{name}});if(!m)m=await p.merchant.create({data:{name,campusId:campus.id,zoneId:zones[zoneName].id,ownerId:u.id}});const found=await p.menuItem.findFirst({where:{merchantId:m.id,name:meal}});if(!found)await p.menuItem.create({data:{merchantId:m.id,name:meal,minPrice,stock,capacity,availableWindow}})}
for(let i=1;i<=4;i++){const email=`student${i}@campusloop.demo`;await p.user.upsert({where:{email},update:{},create:{name:`Student ${i}`,email,passwordHash:await bcrypt.hash('Student123!',10),role:'STUDENT',campusId:campus.id}})}
console.log('Seeded demo campus and accounts');await p.$disconnect();
