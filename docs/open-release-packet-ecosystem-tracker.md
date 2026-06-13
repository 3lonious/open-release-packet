# Open Release Packet Ecosystem Tracker

Status: active build tracker  
Owner: Chosen Masters  
Last updated: 2026-06-13

## Direction

Chosen Masters should not wait for a legacy distributor, closed dashboard, or private DSP feed before artists can release, sell, document, and export their music. The platform should make the artist-owned Open Release Packet the source of truth first, then treat official registries, distributors, royalty systems, and DSPs as adapters.

This tracker keeps the two sides clear:

- We can build the open packet, rights workflow, review flow, exports, direct sales, and open-source standard ourselves.
- We still need authorized access for official identifiers and store delivery where an external registry, society, or DSP controls the rail.

## Live Now

- [x] Public song uploads can create or refresh an Open Release Packet draft.
- [x] Uploaded cover art can be carried into the packet as a URL or embedded upload artwork.
- [x] Drafts store release metadata, track metadata, credits, rights, splits, platform targets, and NFT extension data.
- [x] Open release and recording IDs are generated for portability while official identifiers are pending.
- [x] The dashboard validates required fields before Chosen Masters review.
- [x] The dashboard includes a rights completion wizard for ownership, identifiers, clearances, composition data, contributors, splits, and assets.
- [x] Artists can export Open Release Packet JSON.
- [x] Artists can export a human-readable release bundle ZIP with README, packet JSON, rights summary, metadata CSV, asset manifest, and validation report.
- [x] Artists can export audio NFT metadata JSON from the same packet.
- [x] Uploads can capture lightweight browser-side waveform peaks, source SHA-256, and a coarse waveform fingerprint.
- [x] The platform stores duplicate-check signals as review data instead of blocking uploads automatically.
- [x] Packets include optional stem evidence fields.
- [x] Packets include opt-in public registry visibility controls.
- [x] Public registry search API only returns opted-in release summaries and redacts raw waveform peaks, source hashes, private duplicate candidates, and stem URLs.
- [x] Public registry UI pages added on top of the public search/detail APIs.
- [x] Duplicate detection now scores waveform similarity beyond exact coarse fingerprint equality.
- [x] Admin duplicate-review queue added for song and release-track duplicate signals.
- [x] Stem archive upload, hashing, S3 storage, and packet evidence metadata added.
- [x] A standalone `open-release-packet/` project exists with schema, example, validator, README, license, and contributing docs.
- [x] Public open letter published at `/open-release-packet-open-letter`.
- [x] Registry governance draft added at `docs/open-release-registry-governance.md`.

## Build Next

- [ ] Add asset verification fields: audio checksum, cover checksum, file size, MIME type, audio format, sample rate, bit depth, cover dimensions, and durable asset URI status.
- [ ] Move audio analysis into a background worker for server-side verification and backfill of old uploads.
- [ ] Replace scan-based waveform similarity with a dedicated perceptual fingerprint index.
- [ ] Add a privacy-preserving registry compare API that returns confidence buckets instead of raw fingerprints.
- [ ] Add bulk admin duplicate-review actions and reviewer audit log export.
- [ ] Add dispute states, correction requests, notice history, and appeal notes.
- [ ] Add signed packet snapshot records so public registry changes can be audited.
- [ ] Add optional stem archive download authorization and retention controls.
- [ ] Add collaborator approval records for credits and splits.
- [ ] Add admin review queue actions for approve, needs revision, hold, and ready for external handoff.
- [ ] Add direct Chosen Masters sales so artists can release and sell on the platform without waiting for DSP delivery.
- [ ] Add a public artist-facing release page that can read from a completed packet.
- [ ] Add payout handoff data for Chosen Masters direct sales.

## Official Identifier Adapters

These should be adapters, not the core standard.

- [ ] ISRC: request SoundExchange/IFPI authorized-channel access for automatic ISRC assignment, or become/partner with an authorized ISRC Manager.
- [ ] UPC/GTIN: decide whether Chosen Masters buys GS1 inventory, requires artists to bring UPCs, or uses an approved partner pool.
- [ ] ISWC/composition data: collect songwriter, publisher, IPI, PRO, share, and work-title fields needed for work registration workflows.
- [ ] MLC: map composition/mechanical data to MLC-ready export fields.
- [ ] Copyright registration: keep packet data ready for copyright registration, but do not claim the packet itself is an official copyright registration.
- [ ] SoundExchange: export recording and rights-owner data in a format ready for manual or future authorized submission.

## Delivery Adapters

These also stay outside the core packet until access is real.

- [ ] DDEX ERN XML export from the packet.
- [ ] Distributor API payload examples.
- [ ] SFTP batch package layout.
- [ ] YouTube Content Manager package mapping, if partner access is approved.
- [ ] DSP delivery status model for sent, accepted, rejected, live, updated, and taken down.
- [ ] Takedown, replacement, and update actions.

## Open-Source Standard Work

- [x] Split `open-release-packet/` into a standalone public GitHub repository.
- [x] Include registry governance docs in the public repository.
- [ ] Add a public open letter and adoption guide for platforms that want to import or export packets.
- [ ] Add a stricter JSON Schema validation command.
- [ ] Add example packets for single, EP, album, instrumental, cover song, sample-cleared track, and NFT-ready release.
- [ ] Add adapter mapping docs for SoundExchange, MLC, GS1/UPC, and DDEX.
- [ ] Add versioning policy for `0.1.x`, `0.2.0`, and breaking changes.
- [ ] Add issue templates for schema proposals, adapter requests, and implementation reports.

## Needed From Chosen Masters

- Confirm the legal user authorization language for storing release packets, collecting rights data, and preparing external submissions.
- Decide whether Chosen Masters will sell music directly on platform first, before DSP delivery.
- Decide whether Chosen Masters will pay out direct sales itself or hand payouts to an external processor.
- Decide whether Chosen Masters should buy/assign UPC inventory or require artists to provide official UPCs.
- Provide any existing SoundExchange, ISRC, UPC, distributor, or label-service account history that may help with authorized access.
- Reject broad non-compete terms for registry/API access unless reviewed by counsel; API, confidentiality, and authorized-representative terms are different from a broad non-compete.

## Boundaries

Open Release Packet does not fake official access. It undercuts lock-in by making the artist's complete release record portable before any external system touches it.

Official identifiers and DSP delivery can be carried by the packet, but they are only official when issued or accepted by the appropriate authorized system.

Waveform fingerprints, duplicate checks, and stems are evidence signals. Exact source-hash matches are strong duplicate indicators. Coarse waveform matches and stem evidence require review because remasters, edits, generated stems, and false positives can happen.

Public registry search must remain opt-in. The public index should expose release identity and status, not raw waveform peaks, private source hashes, duplicate candidates, or private stem URLs.

## Reference Links

- DDEX ERN: https://ddex.net/standards/electronic-release-notification-message-suite/
- IFPI ISRC Managers: https://isrc.ifpi.org/get-isrc/isrc-managers
- SoundExchange/IFPI automatic ISRC assignment announcement: https://www.soundexchange.com/news/soundexchange-ifpi-announce-new-isrc-auto-assignment-capabilities/
- GS1 US UPC/GTIN: https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode
- MLC Work Registration: https://www.themlc.com/work-registration
