#!/usr/bin/env bash
# Reject em dash characters in source files.
# See design/principles.md Protocol 4. The em dash inside the grep pattern is
# intentional and must stay; it is what the script matches on.
#
# CLAUDE.md is excluded because its skills table is injected by the harness
# and contains em dashes in upstream third-party skill descriptions that we
# do not author. Nicolas-authored protocol content sits in design/principles.md
# and design/inspiration.md (Protocol section), both of which are NOT excluded.

set -e

if grep -rn \
  --include="*.svelte" \
  --include="*.ts" \
  --include="*.tsx" \
  --include="*.js" \
  --include="*.jsx" \
  --include="*.css" \
  --include="*.html" \
  --include="*.md" \
  --include="*.json" \
  --exclude="CLAUDE.md" \
  --exclude="pnpm-lock.yaml" \
  --exclude="package-lock.json" \
  --exclude="yarn.lock" \
  --exclude-dir=node_modules \
  --exclude-dir=.svelte-kit \
  --exclude-dir=build \
  --exclude-dir=.vercel \
  --exclude-dir=design \
  --exclude-dir=.git \
  "—" .; then
  echo ""
  echo "Em dash found. See design/principles.md, Protocol 4."
  echo "Use a comma, period, colon, or parentheses instead."
  exit 1
fi

echo "No em dashes found."
exit 0
