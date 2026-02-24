import random
from app.database import SessionLocal
from app.models import Hospital

db = SessionLocal()

cities = ["Chennai", "Mumbai", "Delhi", "Bangalore", "Hyderabad"]
types = ["Government", "Private", "Multi-Specialty"]

names = [
    "Apollo Medical Center",
    "Fortis Healthcare",
    "City Care Hospital",
    "Metro Heart Institute",
    "Global Health Hospital",
    "Sunrise Medical",
    "National Trauma Center"
]

for i in range(100):
    total_beds = random.randint(100, 600)
    icu_total = random.randint(20, 100)

    icu_available = random.randint(0, icu_total)
    general_available = random.randint(10, total_beds)

    occupancy = 100 - (icu_available / icu_total * 100)

    hospital = Hospital(
        hospital_name=random.choice(names) + f" {i}",
        city=random.choice(cities),
        hospital_type=random.choice(types),

        total_beds=total_beds,
        general_beds_available=general_available,

        icu_total=icu_total,
        icu_available=icu_available,

        ventilators_available=random.randint(5, 50),
        oxygen_units_available=random.randint(10, 200),

        has_trauma_center=random.choice([True, False]),
        has_cardiology=random.choice([True, False]),
        has_neurology=random.choice([True, False]),

        occupancy_percentage=round(occupancy, 2)
    )

    db.add(hospital)

db.commit()
db.close()

print("Realistic hospital data inserted.")