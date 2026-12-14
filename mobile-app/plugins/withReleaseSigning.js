// Expo config plugin: signs release builds with an upload keystore whose path and passwords come from
// Gradle properties (~/.gradle/gradle.properties or ORG_GRADLE_PROJECT_* env vars), never from the repo:
//   MEDIAPP_STORE_FILE, MEDIAPP_STORE_PASSWORD, MEDIAPP_KEY_ALIAS, MEDIAPP_KEY_PASSWORD
// Without them, release builds fall back to the debug keystore (installable for testing, not for publishing).
const { withAppBuildGradle } = require('expo/config-plugins');

const SIGNING = `
        release {
            if (project.hasProperty('MEDIAPP_STORE_FILE')) {
                storeFile file(MEDIAPP_STORE_FILE)
                storePassword MEDIAPP_STORE_PASSWORD
                keyAlias MEDIAPP_KEY_ALIAS
                keyPassword MEDIAPP_KEY_PASSWORD
                enableV1Signing true
                enableV2Signing true
                enableV3Signing true
            }
        }`;

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, cfg => {
    let g = cfg.modResults.contents;
    if (!g.includes('MEDIAPP_STORE_FILE')) {
      g = g.replace(/signingConfigs \{/, `signingConfigs {${SIGNING}`);
      g = g.replace(
        /(release \{[^}]*?)signingConfig signingConfigs\.debug/,
        "$1signingConfig project.hasProperty('MEDIAPP_STORE_FILE') ? signingConfigs.release : signingConfigs.debug",
      );
    }
    cfg.modResults.contents = g;
    return cfg;
  });
};
