from pydantic import BaseModel

class RiskPrediction(BaseModel):
    budget: float
    spend_so_far: float
    avg_daily_spend: float
    category_variance: float