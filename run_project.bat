@echo off
echo Starting Backend...
start cmd /k "cd backend && venv\Scripts\activate && uvicorn app:app --reload"

timeout /t 3

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"