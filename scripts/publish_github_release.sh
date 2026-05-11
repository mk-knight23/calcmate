#!/usr/bin/env bash
set -euo pipefail

REPO_FULL_NAME="${1:-mkknight/calcmate}"
TAG="${2:-v1.0.0}"
APK_PATH="${3:-releases/android-apk/CalcMate-preview-v1.0.0-c439c23c.apk}"
CHECKSUM_PATH="${4:-releases/android-apk/SHA256SUMS}"
RELEASE_NOTES="${5:-docs/RELEASE_NOTES_v1.0.0.md}"

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "GITHUB_TOKEN is required."
  echo "Create a GitHub fine-grained token with repo access, then run:"
  echo "export GITHUB_TOKEN=..."
  exit 1
fi

OWNER="${REPO_FULL_NAME%%/*}"
REPO="${REPO_FULL_NAME#*/}"
API="https://api.github.com"

if [[ ! -f "$APK_PATH" ]]; then
  echo "Missing APK: $APK_PATH"
  exit 1
fi

echo "Ensuring GitHub repository exists: $REPO_FULL_NAME"
repo_status="$(curl -sS -o /tmp/calcmate_repo_check.json -w "%{http_code}" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "$API/repos/$REPO_FULL_NAME")"

if [[ "$repo_status" == "404" ]]; then
  curl -sS -f \
    -H "Authorization: Bearer $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github+json" \
    "$API/user/repos" \
    -d "{\"name\":\"$REPO\",\"description\":\"Open-source calculator and offline currency converter built with React Native Expo.\",\"private\":false,\"has_issues\":true,\"has_projects\":false,\"has_wiki\":false}" \
    >/tmp/calcmate_repo_create.json
elif [[ "$repo_status" != "200" ]]; then
  echo "Could not check repo. GitHub returned HTTP $repo_status"
  cat /tmp/calcmate_repo_check.json
  exit 1
fi

git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GITHUB_TOKEN}@github.com/${REPO_FULL_NAME}.git"

echo "Pushing source code"
git push -u origin main

if git rev-parse "$TAG" >/dev/null 2>&1; then
  echo "Tag $TAG already exists locally"
else
  git tag "$TAG"
fi
git push origin "$TAG"

echo "Creating GitHub release"
release_status="$(curl -sS -o /tmp/calcmate_release.json -w "%{http_code}" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  "$API/repos/$REPO_FULL_NAME/releases/tags/$TAG")"

if [[ "$release_status" == "404" ]]; then
  release_payload="$(node -e '
    const fs = require("fs");
    const tag = process.argv[1];
    const body = fs.readFileSync(process.argv[2], "utf8");
    console.log(JSON.stringify({ tag_name: tag, name: "CalcMate v1.0.0", body, draft: false, prerelease: false }));
  ' "$TAG" "$RELEASE_NOTES")"

  curl -sS -f \
    -H "Authorization: Bearer $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github+json" \
    "$API/repos/$REPO_FULL_NAME/releases" \
    -d "$release_payload" \
    >/tmp/calcmate_release.json
elif [[ "$release_status" != "200" ]]; then
  echo "Could not check release. GitHub returned HTTP $release_status"
  cat /tmp/calcmate_release.json
  exit 1
fi

release_id="$(node -e 'const fs=require("fs"); console.log(JSON.parse(fs.readFileSync("/tmp/calcmate_release.json","utf8")).id)')"

upload_asset() {
  local file_path="$1"
  local name
  name="$(basename "$file_path")"
  echo "Uploading release asset: $name"
  curl -sS -f \
    -X POST \
    -H "Authorization: Bearer $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github+json" \
    -H "Content-Type: application/octet-stream" \
    --data-binary @"$file_path" \
    "https://uploads.github.com/repos/$REPO_FULL_NAME/releases/$release_id/assets?name=$name" \
    >/tmp/calcmate_asset_upload.json || {
      echo "Asset upload failed. It may already exist in the release."
      return 0
    }
}

upload_asset "$APK_PATH"
upload_asset "$CHECKSUM_PATH"

git remote set-url origin "https://github.com/${REPO_FULL_NAME}.git"

echo "Done: https://github.com/${REPO_FULL_NAME}/releases/tag/${TAG}"
