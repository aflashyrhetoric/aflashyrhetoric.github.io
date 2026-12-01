#!/usr/bin/env bash
# Builds the site and publishes public/ to the `main` branch (GitHub Pages).
#
# public/ is a git worktree checked out on `main`. Source lives on develop;
# only built output is ever committed to main.
set -euo pipefail
cd "$(dirname "$0")"

if [[ -n $(git status --porcelain) ]]; then
  echo "*** Working directory is dirty. Commit or stash changes first."
  exit 1
fi

echo "*** Preparing public/ as a worktree of origin/main"
git fetch origin main
git worktree remove --force public 2>/dev/null || rm -rf public
git worktree prune
git worktree add -B main public origin/main

echo "*** Clearing old build output (keeping public/.git)"
find public -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

echo "*** Building"
yarn install --frozen-lockfile
yarn build

echo kevinoh.me > public/CNAME
touch public/.nojekyll  # serve files as-is, skip GitHub's Jekyll step

echo "*** Publishing to main"
cd public
git add -A
if git diff --cached --quiet; then
  echo "*** No changes to publish."
else
  git commit -m "Publish $(date -u +%Y-%m-%dT%H:%MZ) from $(git -C .. rev-parse --short HEAD)"
  git push origin main
fi
