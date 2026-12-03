#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
HOOK_PATH="$REPO_ROOT/.git/hooks/pre-commit"

chmod +x "$REPO_ROOT/scripts/check-gates.sh"

cat > "$HOOK_PATH" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
REPO_ROOT="$(git rev-parse --show-toplevel)"
exec "$REPO_ROOT/scripts/check-gates.sh" --pre-commit
EOF

chmod +x "$HOOK_PATH"
echo "Installed L6 PM Hard Gate pre-commit hook at: $HOOK_PATH"
echo "Application code commits are now mechanically blocked until Gates 1-4 pass."
