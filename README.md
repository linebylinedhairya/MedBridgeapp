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

## Firebase connection seam

`src/services/firebase.ts` initializes Firebase Auth and Firestore only when all web configuration values are present. Copy `.env.example` to `.env.local` and fill values from a Firebase web app to initialize those SDK clients. **This alone does not switch the UI to cloud-backed data or enable authentication.** The UI currently uses a local demo adapter; connect feature services to Firestore/Cloud Functions before describing Firebase workflows as live. Never add service account keys or admin credentials to client code.

`firestore.rules` and `storage.rules` are least-privilege starting examples, not a complete production policy. The demo has no Cloud Functions, custom claims provisioning, server-side validation, App Check, transactional volunteer claiming, audit-log backend, or cross-user Firestore repository. Deploy and test rules with an emulator and security review before any real data. Production requires privacy, consent, retention, security, and applicable Indian data-protection review.

## Project layout

- `src/App.tsx` — four role views and connected demo workflows
- `src/styles.css` — responsive design system, motion, and reduced-motion support
- `src/services/firebase.ts` — Firebase initialization seam
- `firestore.rules`, `storage.rules` — safe starter rules
- `.env.example` — empty public web-config placeholders

