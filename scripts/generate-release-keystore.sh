#!/usr/bin/env bash
set -euo pipefail

# Generates a local Release Keystore outside Git for signing WAMEED Release APK & AAB.
KEYSTORE_FILE="${1:-wameed-release.jks}"
KEY_ALIAS="${2:-wameed-release-key}"

if [[ -f "$KEYSTORE_FILE" ]]; then
  echo "Keystore already exists at $KEYSTORE_FILE — refusing to overwrite."
  exit 1
fi

keytool -genkeypair \
  -v \
  -keystore "$KEYSTORE_FILE" \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias "$KEY_ALIAS"

echo ""
echo "Keystore created: $KEYSTORE_FILE (KEEP THIS FILE PRIVATE — NEVER COMMIT TO GIT)."
echo "Add its path and credentials to local.properties (which is gitignored)."
