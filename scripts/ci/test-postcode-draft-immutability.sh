#!/usr/bin/env bash
set -euo pipefail
dir="$(mktemp -d)"
trap 'rm -rf "$dir"' EXIT
cat > "$dir/gh" <<'EOF'
#!/usr/bin/env bash
case "$MOCK_RESULT" in
 true|false|null) echo "$MOCK_RESULT";;
 forbidden) echo 'gh: Resource not accessible by integration (HTTP 403)' >&2; exit 1;;
 notfound) echo 'gh: Not Found (HTTP 404)' >&2; exit 1;;
 timeout) echo 'network timeout' >&2; exit 1;;
esac
EOF
chmod +x "$dir/gh"
export PATH="$dir:$PATH" GITHUB_REPOSITORY=owner/repo
check() {
 local expected="$1" result="$2" confirmed="$3"
 if MOCK_RESULT="$result" OWNER_CONFIRMED_IMMUTABILITY="$confirmed" bash scripts/ci/check-postcode-draft-immutability.sh >/dev/null 2>&1; then
   actual=pass
 else
   actual=fail
 fi
 [[ "$actual" == "$expected" ]] || { echo "Unexpected $result/$confirmed: $actual"; exit 1; }
}
check fail true false
check pass true true
check pass forbidden true
check fail forbidden false
check fail false true
check fail null true
check fail notfound true
check fail timeout true
echo 'Draft immutability fixtures passed'
