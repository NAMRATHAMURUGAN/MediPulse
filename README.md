# 🏥 MediPulse – AI Hospital Capacity Intelligence

MediPulse is a full-stack hospital capacity analytics prototype that integrates:

- Advanced hospital filtering
- City-level data visualization
- ICU critical alerts
- AI-based risk prediction
- Dashboard-style KPI monitoring

---

## 🚀 Tech Stack

### Frontend
- React.js
- Chart.js
- CSS Grid / Flexbox

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Scikit-learn (AI risk prediction)

---

## 📊 Features

### 🏠 Home Dashboard
- Multi-filter hospital search
- KPI cards (Hospitals, ICU, Ventilators, Occupancy)
- Risk color coding (High / Moderate / Low)
- Facilities display (Cardiology, Trauma, Neurology)

### 🌆 City Analytics
- Hospitals by city (Bar chart)
- Risk distribution (Pie chart)
- ICU occupancy trend (Line chart)
- Hospital type breakdown

### 🚨 Risk Alerts
- ICU Critical hospitals auto-detected
- Interactive alert buttons
- Occupancy & shortage details

### 🤖 AI Risk Prediction
- ML-based hospital risk simulation
- Confidence score display

### ℹ️ About
- Structured system overview
- Technology explanation
- Prototype deployment notes

---

## ⚙️ Installation & Setup

1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/medipulse.git
cd medipulse


2️⃣ Backend Setup

cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload

Backend runs on:
http://localhost:8000

3️⃣ Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

▶️ One-Click Run (Windows)

Double click:
run_project.bat


🧠 AI Model Note

The current version uses simulated hospital data.
In production, this system can integrate:

Live hospital APIs

Real-time bed tracking systems

Cloud deployment



📌 Author

Built as a full-stack analytics prototype integrating frontend visualization and backend AI modeling.


---

# ✅ 3️⃣ Backend `requirements.txt`

Create inside `backend/requirements.txt`

```txt
fastapi
uvicorn
sqlalchemy
pydantic
scikit-learn
pandas
numpy
python-multipart

If you used CORS:

fastapi
uvicorn
sqlalchemy
pydantic
scikit-learn
pandas
numpy
python-multipart
python-dotenv

If unsure:

Run inside backend:

pip freeze > requirements.txt

That guarantees correctness.

✅ 4️⃣ Push Project to GitHub (Step-by-Step)

Step 1: Initialize Git (in root folder)
git init

Step 2: Create .gitignore
Create file in root:

.gitignore:
# Python
venv/
__pycache__/
*.pyc

# Node
node_modules/

# Environment
.env

# VS Code
.vscode/

Step 3: Add Files
git add .
git commit -m "Initial MediPulse Full Stack Project"

Step 4: Create Repository on GitHub

Go to GitHub

Click "New Repository"

Name it: medipulse

Do NOT add README (you already have one)

Step 5: Connect Local to GitHub

GitHub will show you commands. Use:

git remote add origin https://github.com/YOUR_USERNAME/medipulse.git
git branch -M main
git push -u origin main

Done.
