#!/usr/bin/env bash
# Only authorizes preparation of an unpublished draft. Never use for publication.
set -euo pipefail
error_file="$(mktemp)"
trap 'rm -f "$error_file"' EXIT
if enabled="$(gh api "repos/$GITHUB_REPOSITORY/immutable-releases" --jq '.enabled' 2>"$error_file")"; then
  if [[ "$enabled" != true ]]; then
    echo "Release immutability is not confirmed enabled; refusing draft" >&2
    exit 1
  fi
  echo "Release immutability confirmed via API"
elif grep -Eq 'HTTP 403\)?$' "$error_file" && [[ "${OWNER_CONFIRMED_IMMUTABILITY:-false}" == true ]]; then
  echo "API requires Administration read; proceeding with explicit owner confirmation for unpublished draft only"
  echo "::warning::Immutability setting not verified by API. Published asset consumer still requires immutable=true."
else
  echo "Cannot confirm immutability; refusing draft" >&2
  exit 1
fi
