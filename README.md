![calcmate — project banner](assets/banner.svg)

# CalcMate

CalcMate is a frontend-only Android-ready React Native app built with Expo. It includes a working calculator and an offline currency converter in one clean mobile interface.

## License

MIT. See [LICENSE](LICENSE).

## Features

- Standard calculator with addition, subtraction, multiplication, division, modulo, powers, decimals, negative numbers, and parentheses.
- Safe custom expression parser. No backend and no Java/Kotlin source required.
- Currency converter with bundled sample rates for USD, EUR, GBP, INR, AED, CAD, AUD, JPY, and SGD.
- Mobile-first UI with large touch targets, accessible labels, and clear calculator/converter tabs.
- GitHub-ready structure with README, test script, CI workflow, and Expo build config.

## Tech Stack

- React Native
- Expo
- TypeScript
- Node test runner for core logic
- EAS config for Android builds

## Project Structure

```text
simple-calculator-app/
  App.tsx
  app.json
  eas.json
  package.json
  tsconfig.json
  README.md
  .github/workflows/ci.yml
  __tests__/
    calculator.test.mjs
  src/
    components/
      CalculatorScreen.tsx
      CurrencyConverterScreen.tsx
      SegmentedControl.tsx
    data/
      currencies.ts
    lib/
      calculator.ts
    theme/
      colors.ts
```

## Run Locally

```bash
npm install
npm start
```

Then open the app in Expo Go, an Android emulator, or a connected Android device.

## Quality Checks

```bash
npm run typecheck
npm test
```

## Android Build Path

Current deployment priority: Expo first. Native Android/iOS builds are later.

For Expo Go preview:

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm run start:tunnel
```

For Expo-hosted preview after login:

```bash
cd "/Users/mkazi/Documents/New project 3/simple-calculator-app"
npm run expo:login
npm run expo:init
npm run deploy:expo
```

More detail: [Expo deployment plan](docs/EXPO_DEPLOYMENT.md).

## Later Android Build Path

For a local Android preview:

```bash
npm install
npx expo start --android
```

For a Play Store-ready Android App Bundle:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile production
```

The production profile in `eas.json` is configured to produce an Android App Bundle.

## Play Store Deployment Checklist

- Create a Google Play Console developer account.
- Set the final Android package name in `app.json`.
- Add app icon, adaptive icon, screenshots, privacy policy, and store listing copy.
- Replace bundled sample currency rates with live or regularly maintained rates before serious public release.
- Run internal testing first, then closed testing or production release.
- Upload the `.aab` from EAS Build to Google Play Console.

Official references:

- [Expo Android production build](https://docs.expo.dev/tutorial/eas/android-production-build/)
- [Expo app store submission](https://docs.expo.dev/deploy/submit-to-app-stores/)
- [Google Play Console app setup](https://support.google.com/googleplay/android-developer/answer/9859152)
- [Android App Bundle upload guide](https://developer.android.com/studio/publish/upload-bundle)

## Open-Source Distribution

This project is prepared for GitHub Releases, Obtainium, IzzyOnDroid, F-Droid, OpenAPK, Aptoide, and Accrescent.

Details: [Distribution plan](docs/DISTRIBUTION_PLAN.md).

Public release:

- [GitHub repository](https://github.com/mk-knight23/calcmate)
- [CalcMate v1.0.0 APK release](https://github.com/mk-knight23/calcmate/releases/tag/v1.0.0)

Install with Obtainium:

1. Install Obtainium on Android.
2. Add `https://github.com/mk-knight23/calcmate`.
3. Select GitHub Releases as the source.
4. Install the latest APK asset.

## Next Decisions

1. Should this stay Expo-only, or should we later generate native Android folders?
2. Do you want offline sample currency rates only, or live exchange rates from an API?
3. Which store should be first: Google Play Store, Amazon Appstore, Samsung Galaxy Store, or direct APK distribution?
4. Should the first release be free, paid, or ad-supported?
