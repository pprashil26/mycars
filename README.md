# LIFE CAR V1.0 · Testing candidate

Frozen NSW multi-car management scope. Local-first PWA, not an official registration status service.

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
- Styling is BLOKK-inspired, not an exact CSS transplant because the locked BLOKK source was not supplied.

## Release governance
V1.0 is a **testing candidate**, not a locked stable release. Do not declare verified mobile installation or data integrity until tested on the target devices.

## Source attribution
Emergency summaries are based on linked NSW Government, Legal Aid NSW and NRMA pages; guide dates are recorded in guides-v100.js. Visual in this file was generated with Microsoft Copilot.

## Repository update summary
`feat: add LIFE CAR V1.0 NSW multi-car PWA testing candidate with local records, verified backup, offline HELP and versioned shell`
