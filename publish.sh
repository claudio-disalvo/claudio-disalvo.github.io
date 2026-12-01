#!/usr/bin/env bash
set -euo pipefail

MSG="${1:-Update academic website}"

git status -sb
echo ""

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' non configurato."
  echo "Esegui prima: git remote add origin https://github.com/claudio-disalvo/claudio-disalvo.github.io.git"
  exit 1
fi

git add -A
if git diff --cached --quiet; then
  echo "Nessuna modifica da committare. Eseguo solo il push su origin/main..."
else
  git commit -m "$MSG"
fi

git push -u origin main
echo ""
echo "Push completato! Segui il deploy su:"
echo "  https://github.com/claudio-disalvo/claudio-disalvo.github.io/actions"
echo "Il sito sarà live su:"
echo "  https://claudio-disalvo.github.io"
