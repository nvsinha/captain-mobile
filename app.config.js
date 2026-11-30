const app = require('./app.json');
const { otaRuntimeVersion } = require('./scripts/ota-runtime-version');

/**
 * CDXC:Release 2026-10-23 DECISION: the phone app updates its JavaScript over the air from our own
 * server, a Cloudflare Worker with R2 at ota.captain.invalid (user picked "Self-hosted (R2 + a small
 * Worker)" over EAS Update, gxserver and hot-updater). Every update is signed in CI with a key that
 * never leaves the release secrets; the binary carries only the certificate (certs/certificate.pem).
 * Release builds and update exports (CAPTAIN_RELEASE_VERSION set) turn updates on; local and dev
 * builds keep them off so Metro always wins.
 *
 * CDXC:Release 2026-11-30 DECISION: User, renaming the app to Captain, chose to disconnect the original
 * author's services. Their certificate was removed, and updates stay off until a release build has both
 * CAPTAIN_OTA_SERVER and Captain's own certs/certificate.pem. Supersedes turning them on for every release.
 * SEE-ALSO: tooling/release-mobile/ota-server/ (the Worker), tooling/release-mobile/ota-publish.mjs.
 */
// CAPTAIN_OTA_SERVER points a test build at another server (a local `wrangler dev`, for example),
// as it does for tooling/release-mobile/ota-publish.mjs.
const OTA_MANIFEST_URL = `${(process.env.CAPTAIN_OTA_SERVER || 'https://ota.captain.invalid').replace(/\/+$/, '')}/v1/manifest/production`;

function releaseBuildNumber(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) {
    throw new Error(`CAPTAIN_RELEASE_VERSION must be MAJOR.MINOR.PATCH, got ${version}`);
  }
  return Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]);
}

// Android in-app self-update from GitHub Releases. The app is distributed as a
// sideloaded APK today, so it checks GitHub for a newer release and installs it
// through the system package installer. Google Play rejects apps that install
// other packages, so set CAPTAIN_ANDROID_SELF_UPDATE=0 before a Play Store
// build: that blocks the REQUEST_INSTALL_PACKAGES permission in the manifest
// on the next `expo prebuild` and makes `ANDROID_SELF_UPDATE_ENABLED`
// (src/config/featureFlags.ts) false, which removes the update check and UI.
// The permission is blocked (tools:node="remove"), not just left out, so a
// prebuild over an android/ folder generated for the GitHub APK, or a library
// that declares it, cannot carry it into the Play build.
// `tooling/release-mobile/android.sh` (CAPTAIN_ANDROID_DISTRIBUTION=play)
// fails the build when it is still there.
const ANDROID_SELF_UPDATE_PERMISSION = 'android.permission.REQUEST_INSTALL_PACKAGES';

function androidSelfUpdateEnabled() {
  const raw = process.env.CAPTAIN_ANDROID_SELF_UPDATE;
  if (raw === undefined || raw === '' || raw === '1') return true;
  if (raw === '0') return false;
  throw new Error(`CAPTAIN_ANDROID_SELF_UPDATE must be 0 or 1, got ${raw}`);
}

module.exports = () => {
  const version = process.env.CAPTAIN_RELEASE_VERSION || app.expo.version;
  const buildNumber = process.env.CAPTAIN_RELEASE_BUILD_NUMBER || String(releaseBuildNumber(version));
  const androidSelfUpdate = androidSelfUpdateEnabled();
  const basePermissions = app.expo.android.permissions ?? [];
  const baseBlockedPermissions = app.expo.android.blockedPermissions ?? [];
  const overTheAir = Boolean(process.env.CAPTAIN_RELEASE_VERSION);
  const overTheAirUpdates =
    overTheAir &&
    Boolean(process.env.CAPTAIN_OTA_SERVER) &&
    require('fs').existsSync(require('path').join(__dirname, 'certs/certificate.pem'));

  return {
    ...app.expo,
    version,
    extra: {
      ...app.expo.extra,
      androidSelfUpdate,
    },
    updates: overTheAirUpdates
      ? {
          enabled: true,
          url: OTA_MANIFEST_URL,
          // Check at every launch without waiting: the app starts on what it has, the download
          // runs in the background, and the update applies at the next launch or on Restart.
          checkAutomatically: 'ON_LOAD',
          fallbackToCacheTimeout: 0,
          codeSigningCertificate: './certs/certificate.pem',
          codeSigningMetadata: { keyid: 'main', alg: 'rsa-v1_5-sha256' },
          // The server sends whole bundles; there is no patch to ask for.
          enableBsdiffPatchSupport: false,
        }
      : { enabled: false },
    ios: {
      ...app.expo.ios,
      buildNumber,
      runtimeVersion: overTheAir ? otaRuntimeVersion('ios', { androidSelfUpdate }) : 'dev',
    },
    android: {
      ...app.expo.android,
      runtimeVersion: overTheAir ? otaRuntimeVersion('android', { androidSelfUpdate }) : 'dev',
      versionCode: Number(buildNumber),
      permissions: androidSelfUpdate ? [...basePermissions, ANDROID_SELF_UPDATE_PERMISSION] : basePermissions,
      blockedPermissions: androidSelfUpdate
        ? baseBlockedPermissions
        : [...baseBlockedPermissions, ANDROID_SELF_UPDATE_PERMISSION],
    },
  };
};
