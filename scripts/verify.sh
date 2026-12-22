#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run typecheck
npm run lint
npm audit --audit-level=high
docker run --rm -v "$PWD:/repo" zricethezav/gitleaks:latest detect --source /repo --no-git
docker run --rm -v "$PWD:/src" semgrep/semgrep semgrep --config p/security-audit --error --exclude node_modules --exclude dist --exclude .astro /src
npm run test:cov
npm run build
