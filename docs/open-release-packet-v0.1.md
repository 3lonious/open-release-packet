# Open Release Packet v0.1

Status: draft  
Owner: Chosen Masters  
Package id: `org.openreleasepacket`  
Current version: `0.1.0`

## Purpose

Open Release Packet is an artist-owned standard for packaging the facts needed to release music. It is not a distributor, DSP feed, royalty company, or DDEX replacement. It is the portable source record that can be exported before a distributor, delivery partner, rights administrator, archive, or future DDEX converter touches the release.

The practical goal is simple:

An artist should be able to prepare one complete release packet and take it anywhere.

## Why This Exists

Music distribution systems often keep the most important release data trapped inside private dashboards. Artists enter titles, credits, ownership, splits, artwork, audio, identifiers, and target platforms, but the platform often becomes the only usable copy of that work. If the artist changes distributors, gets rejected, loses access, or wants to audit what was submitted, they may have to rebuild the release from scratch.

Open Release Packet changes the default:

- The artist owns the release data.
- The platform validates and packages the data.
- Delivery services become adapters, not owners of the catalog record.
- A release can be reviewed before it is pushed into a locked delivery pipe.
- Future systems can translate the packet into DDEX, CSV, distributor APIs, manual review forms, or archival records.

This undercuts lock-in by separating the artist-owned release record from the distributor-owned delivery channel.

## What Artists Can Do With It

An artist can use an Open Release Packet to:

- Keep a portable copy of release metadata, credits, rights, assets, and target platforms.
- Hand the same package to different distributors or label-services teams.
- Compare distributor requirements without retyping the entire release.
- Keep proof of what credits, splits, ownership lines, UPC, ISRCs, and files were prepared at submission time.
- Move toward a new delivery partner without losing the original release record.
- Build future DDEX or platform-specific exports from the same source data.
- Avoid making the distributor dashboard the only place where the release exists.
- Link a release to planned or minted NFT/collectible metadata without making the NFT platform the source of truth.

## What It Does Not Do Yet

Open Release Packet v0.1 does not:

- Deliver to Spotify, Apple Music, YouTube Music, Amazon, TikTok, or any other DSP.
- Guarantee acceptance by a distributor or DSP.
- Assign UPCs or ISRCs.
- Replace contracts, copyright registrations, publishing administration, PRO registration, or tax/payout setup.
- Replace DDEX for approved distributor-to-DSP delivery.
- Mint NFTs, transfer tokens, verify wallet ownership, audit contracts, or prove collectible authenticity.

Those are future adapters and business relationships. The packet is the portable source of truth before those steps.

## Package Shape

A v0.1 packet is JSON with these top-level sections:

```txt
standard
packet
release
tracks
contributors
rights
officialRegistration
openIdentifiers
assets
targets
registry
extensions
portability
validation
```

The matching JSON Schema lives at:

```txt
schema/v0.1.schema.json
```

## Required Concepts

### `standard`

Identifies the standard and version.

```json
{
  "id": "org.openreleasepacket",
  "name": "Open Release Packet",
  "version": "0.1.0",
  "status": "draft"
}
```

### `packet`

Identifies the exported package, source system, generation time, and delivery state. In v0.1, `deliveryEnabled` must remain `false` unless a real delivery adapter exists.

### `release`

Stores release-level metadata:

- Title
- Primary artist
- Label or imprint
- Single, EP, or album type
- Release date
- Original release date
- Genre
- Language
- UPC/EAN or `needsUpc`
- Copyright and sound recording lines
- Internal notes

### `tracks`

Stores track-level metadata:

- Sequence number
- Song id from the source platform
- Track title
- Track version
- Track artist
- ISRC or `needsIsrc`
- Explicit flag
- Duration
- Audio URL
- Track contributors
- Track splits
- Notes

### `contributors`

Stores release-level people and entities connected to the release. This can include artists, producers, writers, engineers, managers, labels, publishers, or collaborators.

### `rights`

Stores rights-facing data in one place:

- Copyright line
- Sound recording copyright line
- Release contributors
- Track-level split snapshots

This does not create a legal agreement by itself. It preserves the data needed for review, contracts, royalty setup, and payout handoff.

### `officialRegistration`

Stores official code and registration status for the release, recordings, and compositions. This is where UPC, ISRC, ISWC, SoundExchange, MLC, and similar handoff state can be recorded when available.

The section is intentionally status-first. It does not claim the packet issued an official identifier unless an authorized issuer, registry, manager, or partner integration actually did so.

### `openIdentifiers`

Stores Open Release Packet identifiers such as `openReleaseId` and `openRecordingId`. These identifiers keep the packet portable while official identifiers are pending or unavailable.

Open identifiers are not substitutes for official ISRC, UPC, ISWC, copyright registration, MLC registration, PRO registration, or SoundExchange registration where those systems require official identifiers.

### `assets`

Stores references to the files:

- Cover art URL
- Embedded cover art data URI when the upload flow only has a sanitized base64 image
- Cover art source type: `url`, `embedded_data_uri`, or `missing`
- Permanent URI requirement flag for assets that still need IPFS, Arweave, CDN, or other durable hosting
- Audio master URLs
- Source song ids
- Audio analysis status, waveform peaks, source hash, duplicate-check status, and duplicate review status
- Optional stem archive evidence with upload URL, SHA-256, file metadata, and review status

Future versions should add checksums, file size, MIME type, audio format, image dimensions, and storage provider references.

### `targets`

Stores intended platform targets. In v0.1 these are candidate targets only. They do not mean the release has been delivered.

### `registry`

Stores public registry visibility and search settings. The default is private. Public search should only expose opted-in release summaries and should not expose raw waveform peaks, private source hashes, duplicate candidates, or private stem URLs.

Waveform similarity, source hashes, duplicate candidates, review outcomes, and stem evidence are review signals. They help with duplicate and provenance review, but do not prove ownership by themselves.

### `extensions.nft`

Stores optional NFT or collectible linkage:

- Enabled flag
- Mint status: `not_planned`, `planned`, or `minted`
- Chain or network
- Contract standard: `erc721`, `erc1155`, `metaplex`, or `other`
- Contract address
- Token ID
- Token URI
- Metadata URI
- Marketplace URL
- Edition count
- Royalty basis points
- Royalty recipient
- Unlockable or collectible notes

The NFT extension is intentionally a metadata bridge. It does not mint, transfer, verify ownership, or replace a smart contract audit. It lets the artist keep collectible context attached to the same artist-owned release record.

### Audio NFT metadata export

Chosen Masters can also derive a separate audio NFT metadata JSON file from the packet. That export follows the common marketplace shape: `name`, `description`, `image`, `animation_url`, `attributes`, and `properties`.

The export includes an `open_release_packet` block under `properties` so minting tools can see the release title, artist, identifiers, rights lines, NFT options, and readiness warnings. If cover art exists only as embedded upload data, the metadata keeps it, but marks that a permanent URI should be created before minting.

### `portability`

Declares that the packet is artist-owned and exportable, and lists adapter status:

- `manualReview`
- `chosenMastersDirectSales`
- `humanReadableBundle`
- `soundExchangeIsrc`
- `gs1Upc`
- `mlcWorkRegistration`
- `ddexErn`
- `distributorApi`
- `dspDelivery`

### `validation`

Stores the local checklist result at export time. This gives the artist and admin team a visible list of missing items before handoff.

## Chosen Masters v0.1 Implementation

The current dashboard implementation uses the existing Music Distro draft storage, but the exported object is now an Open Release Packet.

Current flow:

1. User uploads a public track.
2. Chosen Masters automatically creates or refreshes an Open Release Packet draft from the upload.
3. The draft auto-fills release metadata, track data, audio references, URL artwork or embedded upload artwork, rights defaults, contributors, platform targets, and NFT-ready extension fields.
4. User opens `Open Release` to confirm UPC, ISRC, release date, credits, splits, wallet, chain, contract, and token metadata.
5. Chosen Masters validates the packet.
6. User completes the rights checklist for ownership, clearances, contributors, splits, composition data, and assets.
7. User exports `*-open-release-packet-v0.1.json`, `*-open-release-bundle-v0.1.zip`, or `*-audio-nft-metadata.json`.
8. User can submit the packet for Chosen Masters review.

Current API storage path remains:

```txt
/api/music-distro/releases
```

That name is legacy implementation detail. The product concept is now Open Release Packet.

## Repository Files

This repository includes:

```txt
README.md
LICENSE
CONTRIBUTING.md
package.json
schema/v0.1.schema.json
examples/minimal-open-release-packet.json
bin/validate.js
docs/open-release-packet-v0.1.md
docs/open-release-registry-governance.md
docs/open-release-packet-ecosystem-tracker.md
docs/music-distro-official-registration-setup.md
```

## Ecosystem Tracker

The active build tracker lives at:

```txt
docs/open-release-packet-ecosystem-tracker.md
```

It separates what Chosen Masters can build directly from what still depends on authorized registry, society, distributor, or DSP access. The packet should remain the artist-owned source record either way.

## Future Versions

Planned v0.2 fields:

- Server-side audio analysis backfill
- Stronger duplicate-similarity index
- Public registry UI pages
- Optional stem archive upload and hashing
- Asset checksums
- Deeper audio format details
- Cover art dimensions
- Contributor role vocabulary
- Split type: master, publishing, admin, recoupment
- Territory controls
- Price tier and preorder fields
- NFT media asset checksums
- NFT chain vocabulary
- NFT contract and token verification status
- Takedown/update/replacement actions
- Signature and approval records
- DDEX ERN export mapping

Planned adapters:

- Human-readable PDF/CSV export
- DDEX ERN XML export
- Distributor API export
- SFTP batch export
- YouTube Content Manager package export, if partner access is approved

## The Important Boundary

Open Release Packet gives artists control over their release record. It does not bypass DSP business approvals. The power is in making the artist's release data portable, auditable, and reusable before any gatekeeper receives it.
