from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from services.destination_selector import select_destination_info
from services.cost_calculator import calculate_costs
from services.itinerary_generator import generate_itinerary

router = APIRouter()


class TripRequest(BaseModel):
    from_city: str
    to_city: str
    budget: int
    duration: int
    interests: List[str] = []


@router.post("/generate-trip")
def generate_trip(req: TripRequest):
    dest_info = select_destination_info(req.to_city)
    trips = []

    variants = [
        {"label": "Budget Pick",  "stay_mult": 0.70, "food_mult": 0.70, "color": "#16A34A", "emoji": "💚"},
        {"label": "Best Value",   "stay_mult": 1.00, "food_mult": 1.00, "color": "#2563EB", "emoji": "⭐", "badge": True},
        {"label": "Comfortable",  "stay_mult": 1.30, "food_mult": 1.20, "color": "#7C3AED", "emoji": "💜"},
        {"label": "Local Vibe",   "stay_mult": 0.85, "food_mult": 1.40, "color": "#D97706", "emoji": "🧡"},
        {"label": "Explorer",     "stay_mult": 1.15, "food_mult": 0.90, "color": "#DC2626", "emoji": "❤️"},
    ]

    for v in variants:
        costs = calculate_costs(
            req.from_city, req.to_city, req.budget, req.duration,
            v["stay_mult"], v["food_mult"]
        )
        if costs["total_cost"] > req.budget * 1.1:
            continue
        itinerary = generate_itinerary(req.from_city, req.to_city, dest_info, req.duration)
        trips.append({
            "destination": req.to_city,
            "origin": req.from_city,
            "label": v["label"],
            "emoji": v["emoji"],
            "badge": v.get("badge", False),
            "theme_color": v["color"],
            "category": dest_info["category"],
            "summary": dest_info["summary"],
            "highlights": dest_info["attractions"][:3],
            "food_specialties": dest_info["food"][:3],
            "travel_cost": costs["travel_cost"],
            "stay_cost": costs["stay_cost"],
            "food_cost": costs["food_cost"],
            "misc_cost": costs["misc_cost"],
            "total_cost": costs["total_cost"],
            "savings": req.budget - costs["total_cost"],
            "itinerary": itinerary,
            "booking_links": {
                "train": "https://www.irctc.co.in",
                "hotel": "https://www.makemytrip.com",
                "bus": "https://www.redbus.in",
                "flight": "https://www.makemytrip.com/flights/",
            },
        })

    return {"trips": trips[:5]}
