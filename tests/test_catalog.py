import json
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path

from catalog import MOVIES, load_bookings, save_booking, search_movies, sort_movies


class CatalogTests(unittest.TestCase):
    def test_search_matches_title_and_genre_case_insensitively(self):
        self.assertEqual([movie["id"] for movie in search_movies("ONE PIECE")], ["one-piece"])
        self.assertEqual([movie["id"] for movie in search_movies("documentary")], ["14-peaks"])
        self.assertEqual(len(search_movies("")), len(MOVIES))

    def test_sort_returns_title_and_runtime_order_without_mutating_source(self):
        original = [movie["id"] for movie in MOVIES]
        by_title = sort_movies()
        by_runtime = sort_movies(sort_by="runtime")
        self.assertEqual([movie["title"] for movie in by_title], sorted(movie["title"] for movie in MOVIES))
        self.assertEqual([movie["runtime"] for movie in by_runtime], sorted(movie["runtime"] for movie in MOVIES))
        self.assertEqual([movie["id"] for movie in MOVIES], original)
        with self.assertRaises(ValueError):
            sort_movies(sort_by="unknown")

    def test_save_validates_and_persists_booking_as_json(self):
        booking = {
            "movie_id": "one-piece",
            "date": "2030-06-12",
            "showtime": "12:30 PM",
            "guest_name": "  Riley  ",
            "seats": ["F1", "A1"],
        }
        with tempfile.TemporaryDirectory() as directory:
            archive = Path(directory) / "nested" / "bookings.json"
            saved = save_booking(booking, archive)
            self.assertEqual(saved["seats"], ["A1", "F1"])
            self.assertEqual(saved["guest_name"], "Riley")
            self.assertEqual(saved["total"], 140000)
            self.assertEqual(load_bookings(archive), [saved])
            self.assertEqual(json.loads(archive.read_text(encoding="utf-8"))[0]["reference"], saved["reference"])
            with self.assertRaisesRegex(ValueError, "already booked"):
                save_booking(booking, archive)

    def test_invalid_seats_and_showtimes_are_rejected(self):
        valid = {
            "movie_id": "one-piece",
            "date": "2030-06-12",
            "showtime": "12:30 PM",
            "guest_name": "Riley",
            "seats": ["A4"],
        }
        for changes in (
            {"seats": ["A4"]},
            {"seats": ["Z9"]},
            {"seats": ["A1", "A1"]},
            {"showtime": "10:00 PM"},
            {"date": "not-a-date"},
            {"guest_name": " "},
        ):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                save_booking({**valid, **changes}, Path(tempfile.gettempdir()) / "unused-bookings.json")

    def test_past_booking_date_is_rejected(self):
        booking = {
            "movie_id": "one-piece",
            "date": (date.today() - timedelta(days=1)).isoformat(),
            "showtime": "12:30 PM",
            "guest_name": "Riley",
            "seats": ["F1"],
        }
        with self.assertRaisesRegex(ValueError, "today or a future date"):
            save_booking(booking, Path(tempfile.gettempdir()) / "unused-bookings.json")

    def test_site_exposes_language_and_currency_preferences(self):
        root = Path(__file__).resolve().parents[1]
        html = (root / "index.html").read_text(encoding="utf-8")
        javascript = (root / "app.js").read_text(encoding="utf-8")
        self.assertIn('id="language-select"', html)
        self.assertIn('id="currency-select"', html)
        self.assertIn('<option value="en">EN</option>', html)
        self.assertIn('<option value="id">ID</option>', html)
        self.assertIn('<option value="IDR">IDR</option>', html)
        self.assertIn('<option value="USD">USD</option>', html)
        self.assertIn("const translations =", javascript)
        self.assertIn('currency: "USD"', javascript)
        self.assertIn("USD_TO_IDR", javascript)

    def test_corrupted_booking_archive_reports_an_error(self):
        with tempfile.TemporaryDirectory() as directory:
            archive = Path(directory) / "bookings.json"
            archive.write_text("{", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "invalid JSON"):
                load_bookings(archive)


if __name__ == "__main__":
    unittest.main()
