# Music Distro Official Registration Setup

This is the practical setup path for making Chosen Masters able to register or record official music identifiers while keeping Open Release Packet artist-owned and portable.

## What We Can Automate Now

When a user uploads a public song, Chosen Masters can:

- Create an Open Release Packet draft.
- Generate an Open Release ID for the release.
- Generate an Open Recording ID for each track.
- Mark release UPC status as `needs_assignment` when no UPC exists.
- Mark track ISRC status as `needs_assignment` when no ISRC exists.
- Mark composition and mechanical registration status as `needs_work_data`.
- Export all of that in the downloadable packet.

Open IDs are not official ISRC, UPC, ISWC, copyright, MLC, PRO, or SoundExchange registrations. They are portable artist-owned identifiers that keep the artist's package useful while official registration is pending.

## What Is Required For Official ISRC Assignment

ISRC is the official identifier for a sound recording. Chosen Masters can only assign official ISRCs if one of these is true:

1. Chosen Masters gets its own ISRC Prefix from the appropriate ISRC agency.
2. Chosen Masters becomes or partners with an official ISRC Manager.
3. A user enters an ISRC already assigned by their label, distributor, or ISRC manager.

Implementation requirements:

- Store the ISRC prefix in server-only config.
- Create a locked assignment ledger.
- Assign the next designation code only once.
- Store recording metadata at assignment time.
- Never reuse an ISRC, even if the song is deleted.
- Keep audit fields: assigned by, assigned at, prefix, designation code, release id, track id, owner id.

Official references:

- IFPI ISRC structure: https://isrc.ifpi.org/isrc-standard/isrc-structure
- IFPI get an ISRC prefix: https://isrc.ifpi.org/get-isrc/get-an-isrc-prefix
- US ISRC Agency: https://usisrc.org/how-it-works/
- SoundExchange ISRC manager route: https://www.soundexchange.com/2024/01/09/all-about-isrcs/

## What Is Required For Official UPC / GTIN Assignment

UPC/GTIN identifies the release product, not the track. Chosen Masters can assign or record official release identifiers if one of these is true:

1. Chosen Masters licenses GS1 GTINs or a GS1 Company Prefix.
2. A distributor or delivery partner provides UPCs.
3. A user enters an existing release UPC.

Implementation requirements:

- Store UPC inventory or provider reference.
- Assign one UPC per release product.
- Never reuse a UPC for a different release.
- Store release metadata at assignment time.
- Keep audit fields: assigned by, assigned at, provider, release id, owner id.

Official reference:

- GS1 US UPC/GTIN setup: https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode

## Composition And Mechanical Registration

ISRC identifies the recording. It does not register the underlying composition. For songwriter/publisher/mechanical royalty readiness, the packet needs:

- Composition title.
- Songwriters and shares.
- Publishers or self-published status.
- IPI/CAE numbers where available.
- PRO affiliation where available.
- ISWC if already assigned.
- Mechanical registration status.

In the United States, The MLC is the official mechanical licensing collective for eligible digital audio mechanical royalties. A user, publisher, or administrator may need to register works there depending on who controls the rights.

Official references:

- The MLC work registration: https://www.themlc.com/work-registration
- The MLC membership and work management: https://www.themlc.com/membership

## Platform Build Order

1. Finish Open Release Packet fields and validation.
2. Add admin-only official identifier assignment screen.
3. Add immutable identifier assignment ledger.
4. Add server-only ISRC prefix configuration.
5. Add UPC inventory/provider records.
6. Add user consent language for identifier assignment.
7. Add assignment buttons:
   - Assign release UPC
   - Assign track ISRC
   - Mark external UPC
   - Mark external ISRC
8. Add export fields for official status plus Open IDs.
9. Add optional registry/provider integrations after credentials exist.

## Consent Language Needed

Before Chosen Masters assigns official identifiers on behalf of users, the user should confirm:

- They own or control the uploaded recording, or are authorized to submit it.
- The metadata they provide is accurate.
- Chosen Masters may assign or record identifiers for the release packet.
- They understand Open IDs are portable packet identifiers, not replacements for official ISRC/UPC/ISWC where official codes are required.

## Current Boundary

Open Release Packet can make registration readiness transparent and portable immediately. Official ISRC/UPC issuance becomes real only after Chosen Masters has an ISRC prefix, an ISRC manager relationship, GS1/UPC inventory, or a distributor/provider integration.
