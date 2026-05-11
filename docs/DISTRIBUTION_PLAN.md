# Distribution Plan

This project is ready for public open-source distribution once a GitHub remote exists.

## 1. GitHub Releases

Status: ready locally, blocked on GitHub authentication/repository creation.

Target:

- Public repository: `mkknight/calcmate` or `musharrafkazi/calcmate`
- Tag: `v1.0.0`
- Release title: `CalcMate v1.0.0`
- APK asset: `releases/android-apk/CalcMate-preview-v1.0.0-c439c23c.apk`
- Checksum asset: `releases/android-apk/SHA256SUMS`

Release notes:

- Use `docs/RELEASE_NOTES_v1.0.0.md`

Automation:

```bash
export GITHUB_TOKEN=...
./scripts/publish_github_release.sh mkknight/calcmate
```

## 2. Obtainium

Status: ready after GitHub release.

Obtainium users can add the public GitHub repository URL and receive APK updates from GitHub Releases.

Recommended README text after GitHub publish:

```text
Install with Obtainium:
1. Install Obtainium on Android.
2. Add the GitHub repository URL.
3. Select GitHub Releases as the source.
4. Install the latest APK asset.
```

## 3. IzzyOnDroid

Status: ready after GitHub release, requires submission to IzzyOnDroid issue tracker.

Requirements to keep visible:

- Public source repository
- Open-source license
- Developer-signed APK release
- Clear app description
- No ads/tracking

Submission summary:

```text
App name: CalcMate
Package: com.mkazi.calcmate
License: MIT
Source: <GitHub repo URL>
APK release: <GitHub release URL>
Description: Frontend-only calculator and offline currency converter built with React Native Expo.
Anti-features: none known; no ads, tracking, or account system.
```

Ready-to-copy templates live in `docs/SUBMISSION_TEMPLATES.md`.

## 4. F-Droid

Status: later. Good for serious FOSS credibility, but likely needs extra build recipe work.

F-Droid expects open source, compliant dependencies, tagged releases, and build metadata. Expo/React Native apps can need extra care because native build tooling must be reproducible enough for review.

Next work:

- Keep Git tags clean.
- Confirm all dependencies are compatible with F-Droid policy.
- Add Fastlane metadata.
- Prepare fdroiddata metadata or open a Request For Packaging.

## 5. OpenAPK

Status: ready after GitHub release.

Use their open-source app listing path with:

- Public GitHub repository
- APK release URL
- License
- App summary
- Package name

## 6. Aptoide

Status: account/form submission required.

Aptoide accepts developer APK uploads through Aptoide Connect. This is broader distribution, not primarily FOSS credibility.

## 7. Accrescent

Status: later or account-gated.

Accrescent is security/privacy-focused and developer-submitted, but acceptance may be limited. Use after GitHub and IzzyOnDroid are live.
