# CareBridge · WebVerse’26 Track 03

A responsive React + TypeScript + Vite hackathon demo for connected healthcare access and practical community support.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` for a production build.

No account, API key, or Firebase project is needed for the demo. Use the **Demo switcher** in the left rail to move among Patient, Doctor, Volunteer, and Admin. All role changes share the same browser-local sample data. Use “Reset demo data” in the browser's site storage if you want to restore the seeded state.

## Working demo journeys

- **Directory and appointments:** search fictional Pune providers, select an online or in-person sample slot, submit a booking, and update its status in the Doctor workspace. Patient and doctor screens use the same saved state.
- **Medical assistance:** create blood, medicine, or other assistance requests; blood requests show fictional nearby donor matches and can progress through Matching and Assistance arranged. Donor availability and compatibility are not verified.
- **Community support:** create practical transport/supplies/essentials requests. In the Volunteer workspace, accept, start, and complete tasks. Status is reflected in the Patient community tracker and completion history.
- **Doctor verification:** submit a fictional profile for review in Doctor; approve or reject it in Admin. Approval is an interactive demo state only.

## Demo boundaries and safety

All providers, profiles, ratings, slots, requests, donor matches, and activity are fictional sample data. State is saved to this browser's `localStorage`; it is not shared across devices or users. There is no live authentication, booking, messaging, emergency response, donor registry, inventory, or matching. CareBridge does not diagnose or prescribe. Do not use real patient data in this demo. Blood compatibility and suitability must be confirmed by a hospital or blood-bank professional. Prescription and regulated-medicine checks remain necessary.

## Firebase demo sync

With a Firebase web config, CareBridge enables Firebase Anonymous Authentication and syncs this demo's shared-role state to the signed-in anonymous user's private `demoSessions/{uid}` document. Enable **Authentication → Anonymous** in Firebase Console, create Firestore in Production mode, and deploy `firestore.rules` before enabling the config. Anonymous users are browser-scoped; this is demo sync, not named accounts or cross-user patient/doctor/volunteer collaboration.

For local development, copy `.env.example` to `.env.local` and fill the web app config. For GitHub Pages, add the six `VITE_FIREBASE_*` values as **repository Actions variables** under Settings → Secrets and variables → Actions → Variables. These web app values are public client configuration, not service-account credentials. Do not add service-account JSON, private keys, or admin credentials to the repo or browser build. The Pages workflow builds in local-only mode until all six variables exist.

The included `firestore.rules` protects demo sessions by Auth UID and keeps other collections denied by default. The broader `appointments`, doctor-approval, volunteer-claiming, and audit-log rules are starter boundaries; production multi-user access still needs trusted Cloud Functions, role/custom-claim provisioning, validation, App Check, and security review. Never use real patient data in this demo.

## Project layout

- `src/App.tsx` — four role views and connected demo workflows
- `src/styles.css` — responsive design system, motion, and reduced-motion support
- `src/services/firebase.ts` — Firebase initialization seam
- `firestore.rules`, `storage.rules` — safe starter rules
- `.env.example` — empty public web-config placeholders

