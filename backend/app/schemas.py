from pydantic import BaseModel
from typing import List

class HospitalResponse(BaseModel):
    id: int
    hospital_name: str
    city: str
    icu_available: int
    occupancy_percentage: float
    risk_level: str

class HospitalListResponse(BaseModel):
    page: int
    limit: int
    total: int
    data: List[HospitalResponse]