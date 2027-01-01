# PangeranCinema

A polished, static cinema booking demo built with a Python-powered movie catalog and a browser-based booking interface. It runs on GitHub Pages with no backend, database, dependencies, or payment processing. The interface supports English and Indonesian, and prices can be displayed in Indonesian rupiah (IDR) or US dollars (USD). USD display uses a fixed demo conversion rate of Rp16,000 per US dollar; booking prices remain defined in IDR.

## Run locally

```bash
python build.py
python -m http.server --directory dist 8000
```

Open [http://localhost:8000](http://localhost:8000). The catalog and prices are defined in `catalog.py`; `build.py` writes them to `dist/catalog.json` and copies the static application files into the deployable `dist/` folder.

## Publish on GitHub Pages

The included GitHub Actions workflow builds and deploys `dist/` to GitHub Pages when changes are pushed to `main` or the workflow is run manually. In the repository’s **Settings → Pages**, select **GitHub Actions** as the build and deployment source.

## What to expect

- Browse original sample movies, showtimes, and dates for the next six days.
- Choose from a six-row seat map; occupied seats are disabled, and premium and standard seats are priced separately.
- Review the itemized price, confirm a name for the booking, and print a ticket with its booking reference.
- Switch the interface between English and Indonesian, and display prices in IDR or USD; preferences are saved in the browser.
- Search films by title, genre, or description, and sort the results by title or runtime.
- Bookings in the website are kept in the current browser’s local storage and shared across tabs in that browser. The Python `save_booking` helper in `catalog.py` also validates and saves local bookings to a JSON file; it is for local Python use, not a server endpoint for the hosted site.
- Python helpers `search_movies`, `sort_movies`, `validate_booking`, `load_bookings`, and `save_booking` cover catalog search/sorting, input checks, and local JSON archive persistence.
- Because GitHub Pages is static and has no shared backend, reservations are **not** synchronized across different browsers or visitors. The demo does not collect payment.

Run the focused Python tests with `python -m unittest discover -s tests`.