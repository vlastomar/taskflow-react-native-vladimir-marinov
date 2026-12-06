# TaskFlow
Android task manager. **APK: pending build and release; replace this line with the actual public APK URL.**

## Setup
Install Node.js 20.19+ and Git. Run `npm install`, then `sh setup.sh` (on Windows use Git Bash or execute the two commands in setup.sh separately). Create a Firebase project, enable Email/Password authentication, create Firestore, publish the included firestore.rules in the Firebase console, register a web app and copy its API key and project ID into `.env` using `.env.example`. Run `npx expo start` and open with a compatible Expo Go client or development build. For EAS, configure the same two EXPO_PUBLIC variables in the build environment, run `npx eas-cli login`, `npx eas-cli build:configure`, then `npx eas-cli build -p android --profile preview`. Install and test the APK, upload it to GitHub Releases and add its URL above.

## Functional Guide
1. **Project overview:** TaskFlow, Productivity. Organize personal tasks, priorities, completion and optional GPS coordinates.
2. **Access:** Guests can log in or register. Authenticated users can list, create, edit, delete and inspect their own tasks and log out.
3. **Authentication:** Firebase REST authentication; SecureStore retains session and refresh token. Startup refreshes the token before rendering private navigation. Logout removes stored session.
4. **Navigation:** Conditional auth stack or main bottom tabs. Tasks tab contains a nested stack with Tasks, Details, Create, Edit and Location. Profile is a separate tab.
5. **List to details:** Select Details on a task; its document ID is passed as route parameter. Details, Edit and Location fetch by ID.
6. **Backend:** Real Firebase Authentication and Firestore REST API, per-user security rules.
7. **CRUD:** GET lists and reads; POST creates; PATCH updates; DELETE removes after confirmation. List reloads on focus and pull-to-refresh.
8. **Forms:** Login, registration, create and edit task. Switch for completion and custom button picker for priority. Keyboard avoiding and safe area wrappers.
9. **Validation:** Email format, password minimum six characters, confirmation matches password, title 3–80 characters, description at least five characters.
10. **Native feature:** GPS location permission and coordinates attached to a task, stored remotely and displayed on the location screen.
11. **Typical flow:** Register, create task, attach location, save, open details, edit or delete, log out.
12. **Errors:** Auth and network errors displayed, loading and empty states, denied location permission handled.

## Verification before submission
This source has not been run on Android. Verify registration, login, restart persistence, logout, protected navigation, all CRUD operations, refresh, validation, GPS permission denial and success, and APK startup. Do not claim these tests passed until performed. Follow course rules on AI assistance and actual Git history.

## Updated architecture
Screens, shared UI, authentication context, Firebase REST services and navigation are in src/. Run npm install and npx expo start --clear. Copy .env.example to .env only for a fresh installation; retain your existing .env when updating. Dashboard includes search, status filters and task counts.

