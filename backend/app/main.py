from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func

from .database import engine, Base, SessionLocal
from .models import Hospital

import joblib
import numpy as np

model = joblib.load("icu_model.pkl")

app = FastAPI(title="MediPulse API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Tables
Base.metadata.create_all(bind=engine)


# ------------------------------
# Risk Intelligence Engine
# ------------------------------
def calculate_risk(hospital: Hospital) -> str:
    score = 0

    # Occupancy impact
    if hospital.occupancy_percentage > 85:
        score += 2
    elif hospital.occupancy_percentage > 70:
        score += 1

    # ICU shortage
    if hospital.icu_available < 5:
        score += 2

    # Ventilator shortage
    if hospital.ventilators_available < 10:
        score += 1

    if score >= 4:
        return "High Risk"
    elif score >= 2:
        return "Moderate Risk"
    else:
        return "Low Risk"


@app.get("/")
def root():
    return {"message": "MediPulse API Running"}


@app.get("/api/hospitals")
def get_hospitals(page: int = 1, limit: int = 20, city: str = None):

    db: Session = SessionLocal()

    try:
        query = db.query(Hospital)

        if city:
            query = query.filter(func.lower(Hospital.city) == city.lower())

        total = query.count()

        hospitals = (
            query.order_by(Hospital.occupancy_percentage.desc())
            .offset((page - 1) * limit)
            .limit(limit)
            .all()
        )

        results = []

        for h in hospitals:
            results.append({
                "id": h.id,
                "hospital_name": h.hospital_name,
                "city": h.city,
                "hospital_type": h.hospital_type,

                "total_beds": h.total_beds,
                "general_beds_available": h.general_beds_available,

                "icu_total": h.icu_total,
                "icu_available": h.icu_available,

                "ventilators_available": h.ventilators_available,
                "oxygen_units_available": h.oxygen_units_available,

                "has_trauma_center": h.has_trauma_center,
                "has_cardiology": h.has_cardiology,
                "has_neurology": h.has_neurology,

                "occupancy_percentage": h.occupancy_percentage,
                "risk_level": calculate_risk(h)
            })

        return {
            "page": page,
            "limit": limit,
            "total": total,
            "data": results
        }

    finally:
        db.close()


from fastapi import Body

@app.post("/api/predict")
def predict_shortage(data: dict):
    icu_total = data["icu_total"]
    icu_available = data["icu_available"]
    general_beds = data["general_beds"]
    ventilators = data["ventilators"]
    oxygen = data["oxygen"]

    occupancy = 100 - (icu_available / icu_total * 100)

    features = np.array([[
        icu_total,
        icu_available,
        general_beds,
        ventilators,
        oxygen,
        occupancy
    ]])

    prediction = model.predict(features)[0]
    probability = model.predict_proba(features).max()

    risk_map = {
        0: "Low Risk",
        1: "Moderate Risk",
        2: "High Risk"
    }

    return {
        "predicted_risk": risk_map[prediction],
        "confidence": round(float(probability) * 100, 2)
    }