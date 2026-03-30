import urllib.parse

MAP_BASE = "https://www.google.com/maps/search/?api=1&query="

DAY_TITLES = [
    "Arrival & First Impressions",
    "Deep Exploration",
    "Hidden Gems",
    "Local Life & Leisure",
    "Farewell Day",
]

TIME_SLOTS = [
    ["7:00 AM", "9:30 AM", "11:30 AM", "2:00 PM", "4:30 PM", "7:00 PM", "9:00 PM"],
    ["8:00 AM", "10:00 AM", "12:00 PM", "2:30 PM", "5:00 PM", "7:30 PM"],
]


def map_link(query: str) -> str:
    return MAP_BASE + urllib.parse.quote(query)


def generate_itinerary(from_city: str, to_city: str, dest_info: dict, duration: int) -> list:
    attractions = dest_info.get("attractions", [])
    food_items = dest_info.get("food", [])

    all_activities = [
        *[{"type": "attraction", "title": f"Visit {a}", "cost": 0,
           "map_link": map_link(f"{a} {to_city}"),
           "note": "Top highlight — must see first!" if i == 0 else None}
          for i, a in enumerate(attractions)],
        *[{"type": "food", "title": f"Try local {f}", "cost": 90,
           "map_link": map_link(f"{to_city} street food {f}"),
           "note": "Local favourite!"}
          for f in food_items],
    ]

    itinerary = []
    act_idx = 0

    for day in range(1, duration + 1):
        slots = TIME_SLOTS[(day - 1) % 2]
        day_acts = []

        if day == 1:
            day_acts.append({
                "time": "5:30 AM", "type": "travel",
                "title": f"Depart {from_city} → {to_city}",
                "cost": 0,
                "map_link": map_link(f"{from_city} railway station"),
                "note": "Book tickets on IRCTC or RedBus well in advance"
            })

        slot_start = 1 if day == 1 else 0
        for s in range(slot_start, min(slot_start + 4, len(slots))):
            if act_idx < len(all_activities):
                act = all_activities[act_idx].copy()
                act["time"] = slots[s]
                day_acts.append(act)
                act_idx += 1

        if day == duration:
            day_acts.append({
                "time": "7:00 PM", "type": "travel",
                "title": f"Return {to_city} → {from_city}",
                "cost": 0,
                "map_link": map_link(f"{to_city} railway station"),
                "note": None
            })

        title = DAY_TITLES[day - 1] if day - 1 < len(DAY_TITLES) else f"Day {day}"
        itinerary.append({"day": day, "title": title, "activities": day_acts})

    return itinerary
