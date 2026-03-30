import random


def estimate_distance(from_city: str, to_city: str) -> int:
    """Estimate distance using a seed-based pseudo-random for consistency."""
    seed = sum(ord(c) for c in (from_city + to_city).lower())
    return 200 + (seed % 800)


def estimate_travel_cost(dist_km: int) -> int:
    if dist_km < 100:  return 150
    if dist_km < 300:  return 350
    if dist_km < 600:  return 650
    if dist_km < 1000: return 1100
    return 1800


def calculate_costs(
    from_city: str, to_city: str, budget: int, duration: int,
    stay_mult: float = 1.0, food_mult: float = 1.0
) -> dict:
    dist_km = estimate_distance(from_city, to_city)
    travel_one_way = estimate_travel_cost(dist_km)
    travel_cost = travel_one_way * 2

    base_stay = 800
    if budget < 4000:  base_stay = 550
    elif budget > 10000: base_stay = 1100
    stay_cost = round(base_stay * stay_mult) * duration

    food_cost = round(duration * 380 * food_mult)
    misc_cost = duration * 120

    return {
        "dist_km": dist_km,
        "travel_cost": travel_cost,
        "stay_cost": stay_cost,
        "food_cost": food_cost,
        "misc_cost": misc_cost,
        "total_cost": travel_cost + stay_cost + food_cost + misc_cost,
    }
