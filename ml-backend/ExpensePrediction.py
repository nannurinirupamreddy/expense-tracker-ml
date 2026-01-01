from pydantic import BaseModel

class ExpensePrediction(BaseModel):
    day_of_month: int
    transactions_so_far: int
    avg_daily_spend: float
    spend_so_far: float
    