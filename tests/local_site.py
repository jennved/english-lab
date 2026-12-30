"""Serve local assets in Playwright without opening a network port."""
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]

def load(page, path='frontend/index.html'):
    def serve(route):
        file = (ROOT / urlsplit(route.request.url).path.lstrip('/')).resolve()
        if file.is_relative_to(ROOT) and file.is_file():
            route.fulfill(path=file)
        else:
            route.abort()
    page.on('pageerror', lambda error: print(str(error)))
    page.route('http://localhost/**', serve)
    page.goto('http://localhost/' + path)
