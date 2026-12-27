#!/bin/sh
# Builds the game and installs it on the paired iPhone (cable or the same Wi-Fi). Run: npm run iphone
# The device and the signing team are found on this Mac, so nothing personal is stored in the repo.
set -e
cd "$(dirname "$0")/.."
OUT="${TMPDIR:-/tmp}/tmurovac-ios"; mkdir -p "$OUT"
DEVICE=$(xcrun devicectl list devices 2>/dev/null | awk '/physical/ && /iPhone/' | grep -Eo '[0-9A-F]{8}-[0-9A-F]{16}' | head -1)
[ -n "$DEVICE" ] || { echo "No paired iPhone found. Unlock it and join the same Wi-Fi."; exit 1; }
TEAM=$(security find-certificate -c "Apple Development" -p | openssl x509 -noout -subject -nameopt multiline | awk -F'= ' '/organizationalUnitName/{print $2}')
[ -n "$TEAM" ] || { echo "No Apple Development certificate found. Sign in to Xcode first."; exit 1; }
npx cap sync ios >/dev/null
echo "Building..."
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -destination "id=$DEVICE" -derivedDataPath "$OUT/dd" \
  -allowProvisioningUpdates DEVELOPMENT_TEAM="$TEAM" CODE_SIGN_STYLE=Automatic build >"$OUT/build.log" 2>&1 || { grep "error:" "$OUT/build.log"; echo "Build failed, see $OUT/build.log"; exit 1; }
echo "Installing..."
xcrun devicectl device install app --device "$DEVICE" "$OUT/dd/Build/Products/Debug-iphoneos/App.app" --timeout 100 | grep "installed"
xcrun devicectl device process launch --terminate-existing --device "$DEVICE" com.noxgp.tmurovac --timeout 30 | tail -1
