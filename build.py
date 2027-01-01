"""Build the Python-powered movie catalog into a GitHub Pages-ready site."""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

from catalog import MOVIES, PRICING, sort_movies

ROOT = Path(__file__).resolve().parent


def build_site(output_dir: Path) -> None:
    """Copy the static client and serialize the Python catalog for deployment."""
    output_dir.mkdir(parents=True, exist_ok=True)
    for filename in ("index.html", "styles.css", "app.js"):
        shutil.copy2(ROOT / filename, output_dir / filename)
    (output_dir / "catalog.json").write_text(
        json.dumps({"movies": sort_movies(MOVIES, "title"), "pricing": PRICING}, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output",
        type=Path,
        default=ROOT / "dist",
        help="directory to write the static site into (default: dist)",
    )
    build_site(parser.parse_args().output)
