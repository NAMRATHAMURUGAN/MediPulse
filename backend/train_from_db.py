import joblib
import numpy as np
import pandas as pd
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Hospital
from sklearn.ensemble import RandomForestClassifier

# Connect to DB
db: Session = SessionLocal()

hospitals = db.query(Hospital).all()

if len(hospitals) == 0:
    print("No hospital data found.")
    exit()

data = []

for h in hospitals:
    occupancy = 100 - (h.icu_available / h.icu_total * 100)

    # Generate label from actual occupancy (ground truth logic)
    if occupancy > 85:
        risk = 2
    elif occupancy > 70:
        risk = 1
    else:
        risk = 0

    data.append([
        h.icu_total,
        h.icu_available,
        h.general_beds_available,
        h.ventilators_available,
        h.oxygen_units_available,
        occupancy,
        risk
    ])

df = pd.DataFrame(data, columns=[
    "icu_total",
    "icu_available",
    "general_beds",
    "ventilators",
    "oxygen",
    "occupancy",
    "risk"
])

X = df.drop("risk", axis=1)
y = df["risk"]

model = RandomForestClassifier(
    n_estimators=200,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

model.fit(X, y)

joblib.dump(model, "icu_model.pkl")

print("Model trained from database and saved successfully.")