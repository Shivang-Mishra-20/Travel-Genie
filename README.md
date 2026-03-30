# 🗺️ TravelGenie v2

> Smart trip planner for Indian college students — any city to any city, real costs, real itineraries.

## ✨ What's New in v2
- Free city-to-city input (e.g. Bhopal → Jaipur, Mumbai → Goa)
- City swap button (⇄)
- Autocomplete for 68+ Indian cities
- Premium dark hero with parallax scrolling orbs
- Sticky navbar, stats strip, How It Works section
- Popular Routes quick-select
- 5 trip variants per search (Budget / Best Value / Comfortable / Local Vibe / Explorer)
- Richer trip cards with color-coded theme bars

## 🚀 Setup

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend → http://localhost:5173  
Backend  → http://localhost:8000

## 📡 API

POST /api/generate-trip
```json
{
  "from_city": "Bhopal",
  "to_city": "Jaipur",
  "budget": 6000,
  "duration": 2,
  "interests": ["heritage", "food"]
}
```
