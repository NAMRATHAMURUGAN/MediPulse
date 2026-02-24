import pandas as pd
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# Load hospitals from DB manually OR simulate training dataset
# For prototype, we'll generate dataset from assumptions

data = []

for icu_total in range(20, 200):
    for icu_available in range(0, icu_total):
        occupancy = 100 - (icu_available / icu_total * 100)

        if occupancy > 85:
            risk = 2   # High
        elif occupancy > 70:
            risk = 1   # Moderate
        else:
            risk = 0   # Low

        data.append([icu_total, icu_available, occupancy, risk])

df = pd.DataFrame(data, columns=[
    "icu_total",
    "icu_available",
    "occupancy",
    "risk"
])

X = df[["icu_total", "icu_available", "occupancy"]]
y = df["risk"]

model = RandomForestClassifier()
model.fit(X, y)

joblib.dump(model, "icu_model.pkl")

print("Model trained and saved.")