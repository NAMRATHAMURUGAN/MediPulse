import json
import random
from datetime import datetime

cities = ["Chennai", "Bangalore", "Hyderabad", "Mumbai", "Delhi"]

hospitals = []

for i in range(1, 101):
    icu_total = random.randint(20, 100)
    icu_available = random.randint(0, icu_total)

    oxygen_total = random.randint(100, 500)
    oxygen_available = random.randint(0, oxygen_total)

    ventilator_total = random.randint(10, 50)
    ventilator_available = random.randint(0, ventilator_total)

    occupancy = round(100 - (icu_available / icu_total * 100), 2)

    hospitals.append({
        "hospital_name": f"City Care Hospital {i}",
        "city": random.choice(cities),
        "icu_total": icu_total,
        "icu_available": icu_available,
        "oxygen_total": oxygen_total,
        "oxygen_available": oxygen_available,
        "ventilators_total": ventilator_total,
        "ventilators_available": ventilator_available,
        "occupancy_percentage": occupancy,
        "last_updated": datetime.now().isoformat()
    })

with open("hospital_data.json", "w") as f:
    json.dump(hospitals, f, indent=4)

print("Hospital data generated successfully!")