#!/bin/bash
set -e
uv venv -p 3.12
uv pip install -r requirements.txt
cp README.md content
.venv/bin/jupyter lite build --contents content --output-dir dist
cp secret-menu.js dist/
sed -i 's|</body>|<script src="/secret-menu.js"></script></body>|' dist/*.html dist/*/*.html
