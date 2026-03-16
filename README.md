This is a simple fullstack app. Frontend is written in React/Vite. Backend is Python/Fastapi + SQLite.

---

## Backend

```bash
cd backend
pip3 install -r requirements.txt
python3 seed_data.py          # seed the DB from incidents.csv
uvicorn app.main:app --reload # http://localhost:8000
```

### Run backend tests

```bash
cd backend
python -m pytest tests/ -v
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

### Run frontend tests

```bash
cd frontend
npm test
```
