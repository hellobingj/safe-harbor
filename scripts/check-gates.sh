#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
GATES_DIR="$REPO_ROOT/docs/gates"

MODE="status"
if [[ "${1:-}" == "--strict" ]]; then
  MODE="strict"
elif [[ "${1:-}" == "--pre-commit" ]]; then
  MODE="pre-commit"
fi

GATES=(
  "01-opportunity-brief.md|Gate 1: Opportunity & Problem Brief|required"
  "02-v1-prd.md|Gate 2: v1 PRD & Ruthless Scope Cut|required"
  "03-xfn-premortem.md|Gate 3: XFN Pre-Mortem & Risk Register|required"
  "04-tech-spec-and-slices.md|Gate 4: Tech Spec, ADRs & Slices|required"
  "05-launch-and-teardown.md|Gate 5: Launch & Post-Mortem|post-launch"
)

ALL_PRECODE_PASSED=true

echo "============================================================"
echo "  L6 Principal IC PM — Hard Gate Scoreboard"
echo "============================================================"

for entry in "${GATES[@]}"; do
  IFS='|' read -r filename label req <<< "$entry"
  filepath="$GATES_DIR/$filename"

  if [[ ! -f "$filepath" ]]; then
    status="MISSING"
  else
    status="$(grep -m1 '^> \*\*STATUS:\*\*' "$filepath" | sed -E 's/.*`([^`]+)`.*/\1/' || true)"
    [[ -z "$status" ]] && status="UNKNOWN"
  fi

  icon="[ ]"
  if [[ "$status" == "PASSED (L6 BAR)" ]]; then
    icon="[x]"
  elif [[ "$status" == "IN REVIEW" ]]; then
    icon="[~]"
  fi

  printf "  %s %-42s -> %s\n" "$icon" "$label" "$status"

  if [[ "$req" == "required" && "$status" != "PASSED (L6 BAR)" ]]; then
    ALL_PRECODE_PASSED=false
  fi
done

echo "============================================================"

if [[ "$ALL_PRECODE_PASSED" == true ]]; then
  echo "  CODING GATE: UNLOCKED (Gates 1-4 passed L6 bar)"
else
  echo "  CODING GATE: LOCKED (Complete & pass Gates 1-4 before coding)"
fi
echo ""

if [[ "$MODE" == "strict" ]]; then
  if [[ "$ALL_PRECODE_PASSED" != true ]]; then
    echo "BLOCKED: Gates 1-4 must all have STATUS: PASSED (L6 BAR) before coding."
    exit 1
  fi
  exit 0
fi

if [[ "$MODE" == "pre-commit" ]]; then
  if [[ "$ALL_PRECODE_PASSED" == true ]]; then
    exit 0
  fi

  STAGED_FILES="$(git diff --cached --name-only --diff-filter=ACM)"
  BLOCKED_FILES=()

  while IFS= read -r file; do
    [[ -z "$file" ]] && continue
    case "$file" in
      docs/*|.github/*|scripts/*|README.md|.gitignore|LICENSE)
        # Planning, playbook, templates, and governance files are always allowed
        ;;
      *)
        BLOCKED_FILES+=("$file")
        ;;
    esac
  done <<< "$STAGED_FILES"

  if [[ ${#BLOCKED_FILES[@]} -gt 0 ]]; then
    echo "COMMIT BLOCKED BY L6 PM HARD GATE!"
    echo ""
    echo "You attempted to commit application/code files before passing Gates 1-4:"
    for bf in "${BLOCKED_FILES[@]}"; do
      echo "  - $bf"
    done
    echo ""
    echo "Finish Gates 1-4 in docs/gates/ and pass the 4-Hat Review first."
    echo "(Docs, templates, and scripts can still be committed anytime.)"
    exit 1
  fi
fi
