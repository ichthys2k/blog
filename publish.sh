#!/usr/bin/env bash
# Baut den Blog und lädt ihn zu Strato hoch. Artikel mit Datum in der Zukunft
# blendet src/lib/posts.ts aus; jeder Lauf veröffentlicht also, was fällig ist.
# Aufruf von Hand: ./publish.sh   ·   automatisch: siehe crontab-Zeile in AGENTS.md
set -euo pipefail
cd "$(dirname "$0")"

# Node auch unter cron finden (nvm oder ~/.local)
export PATH="$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
if [ -s "$HOME/.nvm/nvm.sh" ]; then . "$HOME/.nvm/nvm.sh" >/dev/null; fi

echo "=== $(date '+%Y-%m-%d %H:%M') Veröffentlichen ==="
npm run build
node zip.js
node --env-file=.env deploy.cjs
git push || echo "Hinweis: git push fehlgeschlagen (Blog ist trotzdem online)."
echo "=== fertig ==="
