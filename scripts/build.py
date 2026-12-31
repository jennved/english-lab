"""Build the static Pages entry point, keeping source modules separate."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1] / 'frontend'
html = (root / 'index.html').read_text()
for pattern, tag in [(r'<link rel="stylesheet" href="([^"]+)" />', 'style'),
                     (r'<script src="([^"]+)"></script>', 'script')]:
    def inline(match):
        source = (root / match[1]).read_text()
        if f'</{tag}' in source.lower():
            raise ValueError(match[1])
        return f'<{tag}>\n{source}\n</{tag}>'
    html = re.sub(pattern, inline, html)
target = Path(sys.argv[1])
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(html)
