from fastapi import FastAPI
from pydantic import BaseModel, Field
from ortools.sat.python import cp_model
from typing import List

app = FastAPI(title="Campus Loop Optimisation Service", version="1.0.0")

class Request(BaseModel):
    id: str
    quantity: int = Field(ge=1, le=10)
    budget: int = Field(ge=1)
class Candidate(BaseModel):
    merchant_id: str
    menu_item_id: str
    price: int
    stock: int
    capacity: int
    min_batch: int = 3
    requests: List[Request]

@app.get('/health')
def health(): return {"ok": True, "service": "campus-loop-optimizer"}

@app.post('/optimise')
def optimise(c: Candidate):
    """Select the largest feasible set of student units under merchant constraints."""
    model = cp_model.CpModel()
    selected = [model.new_bool_var(f"r_{i}") for i in range(len(c.requests))]
    quantities = [r.quantity for r in c.requests]
    total = sum(quantities[i] * selected[i] for i in range(len(selected)))
    budget_ok = [r.budget >= c.price for r in c.requests]
    for i, ok in enumerate(budget_ok):
        if not ok: model.add(selected[i] == 0)
    model.add(total <= min(c.stock, c.capacity))
    model.add(total == 0).only_enforce_if(total < c.min_batch) if False else None
    # Reified batch threshold: either no request is selected, or the batch meets minimum size.
    has_any = model.new_bool_var('has_any')
    model.add(total >= 1).only_enforce_if(has_any)
    model.add(total == 0).only_enforce_if(has_any.Not())
    model.add(total >= c.min_batch).only_enforce_if(has_any)
    model.maximize(total * 100 + sum(selected))
    solver = cp_model.CpSolver(); solver.parameters.max_time_in_seconds = 2
    status = solver.solve(model)
    if status not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        return {"feasible": False, "reason": "No feasible batch under budget, stock, capacity and minimum-size constraints", "selected_request_ids": [], "quantity": 0}
    ids = [c.requests[i].id for i in range(len(selected)) if solver.value(selected[i])]
    qty = sum(c.requests[i].quantity for i in range(len(selected)) if solver.value(selected[i]))
    return {"feasible": qty >= c.min_batch, "reason": "Feasible allocation" if qty >= c.min_batch else "Minimum batch not reached", "selected_request_ids": ids if qty >= c.min_batch else [], "quantity": qty if qty >= c.min_batch else 0, "price": c.price}
