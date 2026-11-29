#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "$REPO_ROOT"

chmod +x scripts/hooks/commit-msg scripts/hooks/pre-commit scripts/hooks/pre-push
git config core.hooksPath scripts/hooks

echo "Installed repository Git hooks (core.hooksPath=scripts/hooks)."
