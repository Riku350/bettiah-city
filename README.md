# BETTIAH CITY – West Champaran Digital Information Portal

**Tagline:** अपना जिला, अपनी पहचान – Your District, Your Information.

A modern, mobile-friendly, bilingual (Hindi / English) digital information portal for **West Champaran (Bettiah), Bihar**, built with **React 19 + Vite + TypeScript + Tailwind CSS v4 + Firebase + Leaflet + SheetJS**.

## Data Integrity Policy
- Every record stores `nameEn`, `nameHi`, `sourceUrl`, `sourceName`, `verificationStatus`, `lastVerifiedDate`, and `updatedAt`.
- **No fabricated names, photos, phone numbers, emails, or codes.** Missing details explicitly show `Official Information Not Available` / `आधिकारिक जानकारी उपलब्ध नहीं`.
- Current 2024 Lok Sabha MPs & 2025 Bihar Assembly MLAs are kept strictly separate from Historical Representatives (`2020–2025`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Sitemap
```bash
npm run seo:generate
npm run build
```

## Connecting Firebase (Auth + Cloud Firestore + Storage)
1. Create a Firebase project at https://console.firebase.google.com/
2. Enable **Authentication → Google Sign-In**
3. Create **Cloud Firestore** database and **Firebase Storage**
4. Copy `.env.example` to `.env` and fill in:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_ADMIN_EMAILS` (comma-separated authorized admin Gmail addresses)
5. Deploy security rules & indexes:
   ```bash
   firebase deploy --only firestore,storage
   ```
6. In Firestore, create a document at `/admins/{YOUR_FIREBASE_AUTH_UID}` (with `{ email: "you@gmail.com", role: "admin" }`).
7. Open `/admin`, sign in with Google/Gmail, and click **Seed Firestore** to push all verified datasets to Cloud Firestore!

## Deploying Live (Firebase Hosting)
```bash
npm run build
firebase deploy --only hosting
```

## Bulk CSV / Excel Import (1,483 Villages & 303 Panchayats)
Open `/admin` → **Bulk Import**, download the ready-made Excel template, fill official LGD / Census 2011 data, and upload `.csv`, `.xlsx`, or `.json`. The importer runs:
- Duplicate ID / LGD / Census code detection
- Missing required field detection
- 6-digit PIN code validation
- Source URL verification check
- Preview table & error report before safe confirmation
