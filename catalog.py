"""Sample movie listings and rupiah pricing for the static cinema booking site."""

from __future__ import annotations

from datetime import date
import json
from pathlib import Path
import re
from uuid import uuid4


BOOKING_FEE = 5000

PRICING = {
    "premium": 80000,
    "standard": 55000,
}

MOVIES = [
    {
        "id": "one-piece",
        "title": "One Piece",
        "genre": "Adventure · Animation",
        "runtime": 115,
        "rating": "PG-13",
        "description": "Set sail on a big-screen adventure in search of a legendary treasure.",
        "palette": ["#f04b62", "#45203f"],
        "showtimes": [
            {"time": "12:30 PM", "format": "2D", "sold": ["A4", "B7", "C3", "D8", "E2"]},
            {"time": "3:45 PM", "format": "2D", "sold": ["A2", "C6", "D4", "F7"]},
            {"time": "7:15 PM", "format": "IMAX", "sold": ["A6", "B3", "C8", "E5", "F2"]},
        ],
    },
    {
        "id": "game-of-thrones",
        "title": "Game of Thrones",
        "genre": "Fantasy · Drama",
        "runtime": 140,
        "rating": "TV-MA",
        "description": "A fantasy event about rival houses competing for power across a kingdom.",
        "palette": ["#6489ff", "#24325d"],
        "showtimes": [
            {"time": "1:15 PM", "format": "2D", "sold": ["A3", "B6", "C1", "E8"]},
            {"time": "4:30 PM", "format": "2D", "sold": ["A7", "B2", "D5", "F4"]},
            {"time": "8:00 PM", "format": "IMAX", "sold": ["A5", "C4", "D7", "E3", "F8"]},
        ],
    },
    {
        "id": "ted-lasso",
        "title": "Ted Lasso",
        "genre": "Comedy · Sport",
        "runtime": 120,
        "rating": "TV-MA",
        "description": "An upbeat football coach brings a struggling team together with optimism and humor.",
        "palette": ["#e84963", "#263b61"],
        "showtimes": [
            {"time": "12:00 PM", "format": "2D", "sold": ["A8", "B4", "C7", "D2"]},
            {"time": "3:15 PM", "format": "2D", "sold": ["A1", "C5", "E6", "F3"]},
            {"time": "6:45 PM", "format": "IMAX", "sold": ["B8", "C2", "D6", "E4", "F7"]},
        ],
    },
    {
        "id": "14-peaks",
        "title": "14 Peaks",
        "genre": "Adventure · Documentary",
        "runtime": 101,
        "rating": "PG-13",
        "description": "A high-altitude documentary about one climber's attempt to summit all fourteen 8,000-meter mountains.",
        "palette": ["#69b8ff", "#183e78"],
        "showtimes": [
            {"time": "11:45 AM", "format": "2D", "sold": ["A5", "B1", "C8", "D3"]},
            {"time": "2:50 PM", "format": "2D", "sold": ["A4", "C2", "D7", "E5"]},
            {"time": "7:30 PM", "format": "IMAX", "sold": ["A8", "B5", "C3", "E1", "F6"]},
        ],
    },
]


def search_movies(query: str, movies: list[dict] | None = None) -> list[dict]:
    """Find movies with a matching title, genre, or description."""
    if not isinstance(query, str):
        raise ValueError("Search query must be text.")
    searchable = MOVIES if movies is None else movies
    term = query.strip().casefold()
    if not term:
        return list(searchable)
    return [
        movie
        for movie in searchable
        if term in f"{movie['title']} {movie['genre']} {movie['description']}".casefold()
    ]


def sort_movies(movies: list[dict] | None = None, sort_by: str = "title") -> list[dict]:
    """Return a new movie list sorted by title or running time."""
    sortable = MOVIES if movies is None else movies
    if sort_by == "title":
        return sorted(sortable, key=lambda movie: movie["title"].casefold())
    elif sort_by == "runtime":
        return sorted(sortable, key=lambda movie: movie["runtime"])
    else:
        raise ValueError("sort_by must be 'title' or 'runtime'.")


def validate_booking(booking: dict, movies: list[dict] | None = None) -> dict:
    """Validate booking details and return a normalized, priced booking."""
    if not isinstance(booking, dict):
        raise ValueError("Booking details must be a dictionary.")
    movie_id = booking.get("movie_id")
    movie = next((item for item in (MOVIES if movies is None else movies) if item["id"] == movie_id), None)
    if movie is None:
        raise ValueError("Choose a movie from the current catalog.")

    showtime_name = booking.get("showtime")
    showtime = next((item for item in movie["showtimes"] if item["time"] == showtime_name), None)
    if showtime is None:
        raise ValueError("Choose an available showtime for this movie.")

    booking_date = booking.get("date")
    try:
        parsed_date = date.fromisoformat(booking_date)
    except (TypeError, ValueError) as error:
        raise ValueError("Date must be a valid YYYY-MM-DD date.") from error
    if parsed_date < date.today():
        raise ValueError("Date must be today or a future date.")

    guest_name = booking.get("guest_name")
    if not isinstance(guest_name, str) or not guest_name.strip() or len(guest_name.strip()) > 60:
        raise ValueError("Enter a name between 1 and 60 characters.")

    seats = booking.get("seats")
    if not isinstance(seats, list) or not seats:
        raise ValueError("Select at least one seat.")
    if any(not isinstance(seat, str) or re.fullmatch(r"[A-F][1-8]", seat) is None for seat in seats):
        raise ValueError("Seats must be valid row A–F and seat 1–8 identifiers.")
    if len(set(seats)) != len(seats):
        raise ValueError("A seat cannot be selected more than once.")
    if set(seats).intersection(showtime["sold"]):
        raise ValueError("One or more selected seats are already taken.")

    subtotal = sum(PRICING["premium" if seat[0] in "AB" else "standard"] for seat in seats)
    return {
        "movie_id": movie_id,
        "title": movie["title"],
        "date": parsed_date.isoformat(),
        "showtime": showtime_name,
        "guest_name": guest_name.strip(),
        "seats": sorted(seats),
        "total": round(subtotal + BOOKING_FEE, 2),
    }


def load_bookings(path: str | Path = "bookings.json") -> list[dict]:
    """Read a booking archive from JSON, starting empty when it doesn't exist."""
    archive = Path(path)
    try:
        data = json.loads(archive.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []
    except json.JSONDecodeError as error:
        raise ValueError(f"Booking file {archive} contains invalid JSON.") from error
    if not isinstance(data, list) or any(not isinstance(item, dict) for item in data):
        raise ValueError(f"Booking file {archive} must contain a JSON list of bookings.")
    return data


def save_booking(booking: dict, path: str | Path = "bookings.json") -> dict:
    """Validate and append a booking to a local JSON file."""
    normalized = validate_booking(booking)
    archive = Path(path)
    existing = load_bookings(archive)
    for saved in existing:
        if (
            saved.get("movie_id") == normalized["movie_id"]
            and saved.get("date") == normalized["date"]
            and saved.get("showtime") == normalized["showtime"]
            and set(saved.get("seats", [])).intersection(normalized["seats"])
        ):
            raise ValueError("One or more selected seats are already booked in this archive.")
    normalized["reference"] = uuid4().hex[:8].upper()
    archive.parent.mkdir(parents=True, exist_ok=True)
    archive.write_text(json.dumps([*existing, normalized], indent=2) + "\n", encoding="utf-8")
    return normalized
