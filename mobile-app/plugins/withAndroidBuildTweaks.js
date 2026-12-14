// Expo config plugin: Android build tweaks.
// - Builds native code for both armeabi-v7a (32-bit) and arm64-v8a (64-bit). v1.0.0 shipped arm64-only,
//   which fails to install ("App not installed" / "package appears to be invalid") on phones running a
//   32-bit Android, common on budget devices. ndk.abiFilters also keeps x86/x86_64 libs out of the APK.
// - Points react { hermesCommand } at the Linux x64 hermesc in node_modules (auto-detection fails on
//   non-x64 Linux build hosts).
// - Marks location/camera hardware as optional so devices without them are not filtered out.
const { withAppBuildGradle, withGradleProperties, withAndroidManifest } = require('expo/config-plugins');

const ABIS = 'armeabi-v7a,arm64-v8a';
const OPTIONAL_FEATURES = [
  'android.hardware.location',
  'android.hardware.location.gps',
  'android.hardware.location.network',
  'android.hardware.camera',
  'android.hardware.camera.autofocus',
];

module.exports = function withAndroidBuildTweaks(config) {
  config = withAppBuildGradle(config, cfg => {
    let g = cfg.modResults.contents;
    if (process.platform === 'linux') g = g.replace('/hermesc/%OS-BIN%/hermesc', '/hermesc/linux64-bin/hermesc');
    if (!g.includes('abiFilters')) {
      const filters = ABIS.split(',').map(a => `"${a}"`).join(', ');
      g = g.replace(/(defaultConfig \{\n)/, `$1        ndk { abiFilters ${filters} }\n`);
    }
    cfg.modResults.contents = g;
    return cfg;
  });
  config = withGradleProperties(config, cfg => {
    const props = cfg.modResults.filter(p => !(p.type === 'property' && p.key === 'reactNativeArchitectures'));
    props.push({ type: 'property', key: 'reactNativeArchitectures', value: ABIS });
    cfg.modResults = props;
    return cfg;
  });
  config = withAndroidManifest(config, cfg => {
    const manifest = cfg.modResults.manifest;
    const features = (manifest['uses-feature'] || []).filter(f => !OPTIONAL_FEATURES.includes(f.$['android:name']));
    for (const name of OPTIONAL_FEATURES) features.push({ $: { 'android:name': name, 'android:required': 'false' } });
    manifest['uses-feature'] = features;
    return cfg;
  });
  return config;
};
