from pydantic import BaseModel

class SimilarUser(BaseModel):
    avg_daily_spend: float
    transactions_so_far: int
    category_variance: float