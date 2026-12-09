#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export PATH="$tmp:$PATH" GITHUB_REPOSITORY=example/calendar GITHUB_RUN_ID=1 ARTIFACT_NAME=github-pages-2
export COUNTER="$tmp/counter"
cat > "$tmp/gh" <<'MOCK'
#!/usr/bin/env bash
n=$(cat "$COUNTER" 2>/dev/null || echo 0)
n=$((n+1))
echo "$n" > "$COUNTER"
case "$MODE" in
  delayed) if [[ "$n" -ge 3 ]]; then echo "$ARTIFACT_NAME"; else echo github-pages-1; fi ;;
  duplicate) printf '%s\n%s\n' "$ARTIFACT_NAME" "$ARTIFACT_NAME" ;;
  missing) echo github-pages-1 ;;
  error_then_ready) if [[ "$n" == 1 ]]; then exit 1; else echo "$ARTIFACT_NAME"; fi ;;
esac
MOCK
printf '#!/usr/bin/env bash\nexit 0\n' > "$tmp/sleep"
chmod +x "$tmp/gh" "$tmp/sleep"
run_case() {
  export MODE="$1"
  rm -f "$COUNTER"
  local status=0
  bash "$root/scripts/ci/wait-for-pages-artifact.sh" > "$tmp/output" 2>&1 || status=$?
  if [[ "$status" != "$2" || "$(cat "$COUNTER")" != "$3" ]]; then
    cat "$tmp/output"
    echo "Unexpected result for $MODE: status=$status, attempts=$(cat "$COUNTER")"
    exit 1
  fi
}
run_case delayed 0 3
run_case duplicate 1 1
run_case missing 1 18
run_case error_then_ready 0 2
echo "Pages artifact readiness: 4 mocked cases passed."
