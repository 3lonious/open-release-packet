# Contributing To Open Release Packet

Open Release Packet is intended to be an artist-owned music release standard. Contributions should make release data more portable, auditable, and reusable without implying that a packet itself delivers music to DSPs.

## Principles

- Artist-owned release data comes first.
- Delivery adapters should be separate from the core packet.
- The packet should be readable by humans and machines.
- Required fields should stay practical for independent artists.
- Store-specific fields should live in adapters unless they are broadly useful.
- The standard should not hide missing business requirements such as distributor credentials, DDEX access, UPC/ISRC assignment, tax setup, or royalty administration.

## Change Types

Good v0.x changes include:

- Schema clarifications
- Better validation language
- Example packets
- Rights and split vocabulary improvements
- Asset verification fields
- Adapter mapping documents
- Import/export test fixtures

Avoid changes that:

- Make one distributor's private workflow the default
- Claim DSP delivery without an approved delivery channel
- Force artists to enter unnecessary enterprise metadata
- Mix legal contracts directly into the portable metadata standard

## Proposal Format

For schema changes, include:

- Problem being solved
- Proposed fields
- Example packet before and after
- Migration impact
- Whether the field belongs in the core packet or an adapter

## Versioning

Until v1.0, changes may be breaking, but every breaking change should explain how existing packets can be migrated.
