# LIFE CAR V1.0.1 · Typography testing candidate

Built directly from locked LIFE CAR V1.0. Frozen NSW multi-car management scope. Local-first PWA, not an official registration status service.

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
V1.0.1 is a **testing candidate**, not a locked stable release. Do not declare verified mobile installation or data integrity until tested on the target devices.

## Source attribution
Emergency summaries are based on linked NSW Government, Legal Aid NSW and NRMA pages; guide dates are recorded in guides-v100.js. Visual in this file was generated with Microsoft Copilot.

## Repository update summary
`style: LIFE CAR V1.0.1 selective bold uppercase marker-inspired input typography`

## V1.0.1 focused changes
- Marker-inspired bold uppercase input treatment for registration plate, make/model/variant, colour, insurer and service/maintenance/modification titles.
- VIN and engine numbers use bold legible monospace uppercase.
- Dates, numbers, policy IDs, URLs and notes retain standard readable formatting.
- Uppercase applies on input and when saving relevant fields, not by rewriting existing records.
- Saved display values use the same marker-inspired treatment where relevant.
- No database schema change; V1.0 records and backups remain compatible.
