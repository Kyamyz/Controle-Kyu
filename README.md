# KYU CONTROL

Personal Android device management dashboard — Next.js frontend prototype.

## Current status
This first commit establishes a responsive dashboard UI and multi-device-ready navigation. Device cards are illustrative placeholders; no device is paired and no remote command is sent yet.

## Stack
- Next.js App Router + TypeScript
- React and Lucide icons
- Planned: Firebase Auth/Firestore/FCM and native Android Agent (Kotlin)

## Run locally
```bash
npm install
npm run dev
```

## Planned implementation
1. Firebase authentication and owner-only workspace.
2. Secure one-time device pairing with per-device consent.
3. Kotlin Android Agent with visible permission onboarding.
4. Supported controls: flashlight, wallpaper, device status, and location when granted.
5. Lost Mode information page and owner recovery flow that never replaces Android's system lock screen.
6. Explicitly selected file sharing and notification access only.

## Security boundaries
- No covert camera/microphone access or hidden monitoring.
- No reading WhatsApp private databases or private app messages.
- No bypassing Android lock screen, PIN, biometrics, or factory reset protections.
- Custom HTML is an informational Lost Mode page, not a system lock-screen replacement.
- Every device is independently paired, permissioned, and disconnectable.

See `.env.example` for future Firebase web configuration keys.
