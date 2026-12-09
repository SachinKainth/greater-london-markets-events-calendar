#!/usr/bin/env bash
# The upload API may finalize before the workflow-run artifact index catches up.
# Wait for the exact current-attempt artifact, without retrying a live deployment.
set -euo pipefail
: "${GITHUB_REPOSITORY:?Missing repository}" "${GITHUB_RUN_ID:?Missing run ID}" "${ARTIFACT_NAME:?Missing artifact name}"
for attempt in {1..18}; do
  if names=$(gh api --method GET "repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/artifacts" \
      -f "name=$ARTIFACT_NAME" -f per_page=100 --paginate \
      --jq '.artifacts[] | select(.expired == false) | .name'); then
    count=$(grep -Fxc -- "$ARTIFACT_NAME" <<< "$names" || true)
    if [[ "$count" == 1 ]]; then
      echo "Pages artifact indexed: $ARTIFACT_NAME (attempt $attempt)"
      exit 0
    fi
    if [[ "$count" -gt 1 ]]; then
      echo "::error::Multiple active artifacts named $ARTIFACT_NAME; refusing ambiguous deployment."
      exit 1
    fi
  fi
  echo "Pages artifact not yet visible (attempt $attempt/18)."
  if [[ "$attempt" -lt 18 ]]; then sleep 5; fi
done
echo "::error::Pages artifact $ARTIFACT_NAME not visible after 18 checks."
exit 1
