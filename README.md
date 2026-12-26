# CyberWatch Canada

A public-facing Canadian cyber threat awareness platform.

## Project structure

- `web/`: Next.js website intended for deployment on Vercel.
- `mobile/`: Flutter mobile application starter.
- Threat records in the initial interface are clearly marked as demonstration data. No live incident feed is connected yet.

## Web development

```bash
cd web
npm install
npm run dev
```

## Mobile development

Install Flutter, then:

```bash
cd mobile
flutter pub get
flutter run
```

## Data integrity

Do not publish an incident as confirmed without a credible source. Store source URLs, observed timestamps, disclosure timestamps, verification status, and last-checked timestamps for each record. Distinguish confirmed incidents from advisories, vulnerabilities, claims, and unverified reports.
