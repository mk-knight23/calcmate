# Expo-Only Deployment Plan

This phase keeps CalcMate on Expo only. Android and iOS store builds come later.

## Phase 1: Expo Go Preview

Use this when you want to test or share the app quickly without Play Store or App Store setup.

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm install
npm run start:tunnel
```

Scan the QR code with Expo Go.

## Phase 2: Hosted Expo Update

Use this when you want a persistent Expo-hosted preview branch.

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm run expo:login
npm run expo:init
npm run deploy:expo
```

`expo:init` connects this local app to an Expo project and writes the real Expo project ID into `app.json`.

## Phase 3: Later Native Store Builds

Do this only after the Expo preview is approved.

```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

Android store path: Google Play Console with an Android App Bundle.

iOS store path: App Store Connect with an iOS archive.

## Current Blocker

This machine is not logged into Expo yet. Run:

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm run expo:login
```

After login, the publish command is:

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm run expo:init
npm run deploy:expo
```
