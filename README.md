# LIFE CAR V1.0.2 · Compact fuel testing candidate

Built directly from locked LIFE CAR V1.0.1. Frozen NSW multi-car management scope. Local-first PWA, not an official registration status service.

## Deployment
Upload **all** files and the `icons/` directory to the root of a GitHub Pages repository (or the intended Pages subdirectory). Preserve names and paths. Enable Pages via Settings > Pages, then visit the HTTPS URL. Install using Safari Share > Add to Home Screen on iPhone, or browser install on desktop. Do not open index.html as a local file: IndexedDB, PWA and service worker require a supported secure origin.

## Key limitations
- Registration and policy statuses reflect manually recorded dates. Verify via official Service NSW and insurer sites.
- The PWA does not send background push notifications. Calendar export creates date events, not guaranteed reminders.
- The offline HELP summaries are safety-first and source-linked; model-specific instructions require the owner's manual.
- Data is stored separately in each browser/device. Export backups regularly. Restoring a backup **replaces** local records.
- Backup is JSON with base64 document attachments (up to 10 MB each); large backups may be slow. Do not store passwords or unnecessary identity documents.
- Local recovery snapshots are stored in the same browser and are not a substitute for exported backups.
- Automated shell update checking is available; actual iPhone/desktop install and update tests must be completed by the user before locking.
- Typography uses a bundled offline heavy condensed sans font as a marker-inspired approximation. The actual BLOKK Sharpie font was not available, so this is not an exact font match.

## Release governance
V1.0.2 is a **testing candidate**, not a locked stable release. Do not declare verified mobile installation or data integrity until tested on the target devices.

## Source attribution
Emergency summaries are based on linked NSW Government, Legal Aid NSW and NRMA pages; guide dates are recorded in guides-v100.js. Visual in this file was generated with Microsoft Copilot.

## Repository update summary
`feat: LIFE CAR V1.0.2 compact per-car fuel logging with price per litre and L/100 km`

## V1.0.1 focused changes
- Marker-inspired bold uppercase input treatment for registration plate, make/model/variant, colour, insurer and service/maintenance/modification titles.
- VIN and engine numbers use bold legible monospace uppercase.
- Dates, numbers, policy IDs, URLs and notes retain standard readable formatting.
- Uppercase applies on input and when saving relevant fields, not by rewriting existing records.
- Saved display values use the same marker-inspired treatment where relevant.
- No database schema change; V1.0 records and backups remain compatible.

## V1.0.2 fuel scope
- Collapsed FUEL section per vehicle: date, odometer, litres, price per litre (AUD), full/partial fill. Total cost is calculated, not manually entered. No fuel price comparison.
- L/100 km calculated only for complete intervals between full tanks, including any partial fills between them. Weighted average based on valid full-to-full intervals. Skipped fills can make estimates unreliable.
- Add/edit/delete, chronological history, and fuel included in full backup/restore.
- IndexedDB V2 adds only the `fuel` store. Existing V1.0.1 records are not migrated or rewritten.
- Backup format V2 includes fuel; V1 backups are accepted and imported with empty fuel records.
- To deploy, replace index.html, service-worker.js and README.md; add app-v102.js, styles-v102.css and db-v102.js. Keep the unchanged guides, manifest, font and icons.

## LIFE CAR V1.0.3 compact vehicle photo testing candidate
Built directly from user-provided locked V1.0.2 source files. Adds one optional locally stored photo per vehicle, with ADD/REPLACE/REMOVE controls in vehicle details and 100x70px summary thumbnails. Upload JPEG/PNG/WebP up to 10 MB; processed at up to 800x600, compressed to at most approximately 150 KB. No cloud, manufacturer lookup, gallery, or new tab.

IndexedDB V3 adds `vehiclePhotos` only; no existing stores are rewritten. Backup format V3 includes photo data and SHA-256 integrity; V1/V2 backups remain importable. Keep V1.0.2 as rollback until user testing.

**Deployment:** Replace `index.html`, `service-worker.js`, `README.md`; upload `app-v103.js`, `db-v103.js`, `styles-v103.css`. Retain unchanged `guides-v100.js`, `manifest.webmanifest`, `marker-bold.woff2`, and `icons/` from your existing GitHub repository. This is an incremental deployment ZIP because those binary/static assets were not attached.

Commit: `feat: LIFE CAR V1.0.3 compact local vehicle photos with verified backup`

## LIFE CAR V1.0.4 testing candidate
Built directly from locked V1.0.3. Reuses existing insurer, policy and premium fields; relabels premium as AMOUNT PAID ($). Adds optional registrationAmountPaid to existing registration objects, excluding CTP. Compact summary shows provider, policy and paid amount only when entered.

SHARE CAR INFO creates a 1080px PNG locally, including car photo if available, registration plate, expiry dates and insurer names. Policy numbers and amounts are excluded by default and may be opted in. Native file sharing is used where supported; SAVE PNG works as fallback. No external server, API, or additional database stores.

**Deployment:** Replace `index.html`, `service-worker.js`, `README.md`; upload `app-v104.js`, `styles-v104.css`. Retain `db-v103.js`, `guides-v100.js`, `manifest.webmanifest`, `marker-bold.woff2`, and `icons/` unchanged.

**Commit:** `feat: LIFE CAR V1.0.4 compact insurance costs and shareable PNG card`

## LIFE CAR V1.0.4.1 focused registration amount display
- REGO amount paid is now visibly displayed on the main registration row, beside the recorded status, when entered.
- Individual registration history entries also show their own amount paid, making it clear which renewal record contains the amount.
- Amount remains attached only to its own registration record. Missing values are hidden, and older amounts are never incorrectly attributed to newer renewals.
- No database, backup, insurance, fuel, photo, or sharing logic changes.
- Replace index.html and service-worker.js; add app-v1041.js and styles-v1041.css; optionally replace README.md.
- Commit: `fix: LIFE CAR V1.0.4.1 show registration amount paid in summary and record details`

## LIFE CAR V1.0.4.2 registration payment capture correction
- If the latest registration record has no saved amount, the car summary now offers a subtle ADD REGO AMOUNT control. It opens the exact registration record with the amount field focused.
- If multiple records share the latest expiry date, a record containing a saved amount is preferred. Amounts from older expiry dates are never reused.
- On save, the registration amount is read back from IndexedDB by record ID and checked before reporting success.
- No data schema or backup changes. Replace index.html, service-worker.js and README.md; add app-v1042.js and styles-v1042.css.
- Commit: `fix: LIFE CAR V1.0.4.2 make registration payment capture visible and verified`
