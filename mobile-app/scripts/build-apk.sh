#!/usr/bin/env bash
# Builds a signed release APK locally: ./scripts/build-apk.sh  ->  dist/MediApp-v<version>.apk
# Needs JDK 17 + ANDROID_HOME, and signing props (MEDIAPP_*) in ~/.gradle/gradle.properties
# (see plugins/withReleaseSigning.js). Without them the APK is signed with the debug key.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(node -p "require('./app.json').expo.version")
npx expo prebuild --platform android --clean --no-install
cd android
./gradlew assembleRelease -x lint --no-daemon --console=plain
mkdir -p ../dist
cp app/build/outputs/apk/release/app-release.apk "../dist/MediApp-v${VERSION}.apk"
echo "APK: $(cd .. && pwd)/dist/MediApp-v${VERSION}.apk"
