from sqlalchemy import Column, Integer, String, Float, Boolean
from .database import Base

class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(Integer, primary_key=True, index=True)
    hospital_name = Column(String, nullable=False)
    city = Column(String, nullable=False)
    hospital_type = Column(String)  # Government / Private / Multi-Specialty

    total_beds = Column(Integer)
    general_beds_available = Column(Integer)

    icu_total = Column(Integer)
    icu_available = Column(Integer)

    ventilators_available = Column(Integer)
    oxygen_units_available = Column(Integer)

    has_trauma_center = Column(Boolean)
    has_cardiology = Column(Boolean)
    has_neurology = Column(Boolean)

    occupancy_percentage = Column(Float)