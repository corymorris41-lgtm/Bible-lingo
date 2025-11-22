# Bible Duo — Expo Starter (Upgraded)

Includes:
- XP, streaks, simple leaderboards (Firestore-ready placeholders)
- Local progress storage (AsyncStorage) + sync hooks
- Spaced repetition scheduler
- Audio & TTS placeholders (expo-av, expo-speech)
- Firebase placeholders for Auth and Firestore
- GitHub Actions workflow to publish to Expo using EXPO_TOKEN

Run locally:
1. npm install
2. expo start

Publishing via CI: see .github/workflows/publish.yml


## Next steps I prepared for you

- `docs/github_push.md` — helper script and curl commands to create a GitHub repo and push the project using a PAT.
- `src/services/sync.ts` — function to sync progress to Firestore leaderboards.
- `firebase.rules` — example Firestore security rules for leaderboards collection.
- Jest testing setup with a sample test. Run `npm test` after `npm ci`.

I cannot push to your GitHub or configure Firebase on your behalf without your credentials or tokens. Follow `docs/github_push.md` to create the repo and push, and set the Firebase config in `src/services/firebase.ts` to enable syncing.
