#!/usr/bin/env bash
set -e
PORT=${1:-8000}
echo "Lancement de Librairie Touba Darou Rahim sur http://localhost:$PORT"
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  python -m http.server "$PORT"
elif command -v npx >/dev/null 2>&1; then
  npx --yes serve . -l "$PORT"
else
  echo "Aucun serveur local trouvé (Python 3 ou Node.js). Ouvrez simplement index.html dans votre navigateur."
  open index.html 2>/dev/null || xdg-open index.html 2>/dev/null || true
fi
