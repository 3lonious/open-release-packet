#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const REQUIRED_TOP_LEVEL_SECTIONS = [
  "standard",
  "packet",
  "release",
  "tracks",
  "contributors",
  "rights",
  "officialRegistration",
  "openIdentifiers",
  "assets",
  "targets",
  "registry",
  "extensions",
  "portability",
  "validation",
];

const REQUIRED_ADAPTER_STATUS_KEYS = [
  "manualReview",
  "chosenMastersDirectSales",
  "humanReadableBundle",
  "soundExchangeIsrc",
  "gs1Upc",
  "mlcWorkRegistration",
  "ddexErn",
  "distributorApi",
  "dspDelivery",
];

function addError(errors, message) {
  errors.push(message);
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validatePacket(packet) {
  const errors = [];

  if (!isObject(packet)) {
    return ["Packet must be a JSON object."];
  }

  REQUIRED_TOP_LEVEL_SECTIONS.forEach((section) => {
    if (!(section in packet)) {
      addError(errors, `Missing top-level section: ${section}`);
    }
  });

  if (packet.standard?.id !== "org.openreleasepacket") {
    addError(errors, "standard.id must be org.openreleasepacket.");
  }

  if (packet.standard?.name !== "Open Release Packet") {
    addError(errors, "standard.name must be Open Release Packet.");
  }

  if (packet.standard?.version !== "0.1.0") {
    addError(errors, "standard.version must be 0.1.0.");
  }

  if (packet.packet?.deliveryEnabled !== false) {
    addError(errors, "packet.deliveryEnabled must be false in v0.1.");
  }

  if (packet.packet?.deliveryStatus !== "portable_packet_only") {
    addError(errors, "packet.deliveryStatus must be portable_packet_only in v0.1.");
  }

  if (!packet.release?.title) {
    addError(errors, "release.title is required.");
  }

  if (!packet.release?.primaryArtistName) {
    addError(errors, "release.primaryArtistName is required.");
  }

  if (!Array.isArray(packet.tracks) || packet.tracks.length === 0) {
    addError(errors, "tracks must contain at least one track.");
  }

  if (!Array.isArray(packet.contributors)) {
    addError(errors, "contributors must be an array.");
  }

  if (!Array.isArray(packet.targets?.platforms)) {
    addError(errors, "targets.platforms must be an array.");
  }

  if (!isObject(packet.assets?.coverArt)) {
    addError(errors, "assets.coverArt must be an object.");
  } else {
    const coverArt = packet.assets.coverArt;
    if (!["url", "embedded_data_uri", "missing"].includes(coverArt.sourceType)) {
      addError(
        errors,
        "assets.coverArt.sourceType must be url, embedded_data_uri, or missing."
      );
    }
    if (typeof coverArt.requiresPermanentUri !== "boolean") {
      addError(errors, "assets.coverArt.requiresPermanentUri must be a boolean.");
    }
    if (coverArt.sourceType === "embedded_data_uri" && !coverArt.embeddedDataUri) {
      addError(
        errors,
        "assets.coverArt.embeddedDataUri is required when sourceType is embedded_data_uri."
      );
    }
  }

  if (packet.targets?.deliveryEnabled !== false) {
    addError(errors, "targets.deliveryEnabled must be false in v0.1.");
  }

  if (!isObject(packet.registry)) {
    addError(errors, "registry must be an object.");
  } else {
    if (!["private", "unlisted", "public"].includes(packet.registry.visibility)) {
      addError(errors, "registry.visibility must be private, unlisted, or public.");
    }
    if (packet.registry.visibility !== "public" && packet.registry.searchable) {
      addError(errors, "registry.searchable can only be true when visibility is public.");
    }
  }

  if (!isObject(packet.extensions)) {
    addError(errors, "extensions must be an object.");
  }

  if (!isObject(packet.extensions?.nft)) {
    addError(errors, "extensions.nft must be an object.");
  }

  if (packet.extensions?.nft) {
    const nft = packet.extensions.nft;
    if (typeof nft.enabled !== "boolean") {
      addError(errors, "extensions.nft.enabled must be a boolean.");
    }

    if (!["not_planned", "planned", "minted"].includes(nft.mintStatus)) {
      addError(
        errors,
        "extensions.nft.mintStatus must be not_planned, planned, or minted."
      );
    }

    if (
      nft.contractStandard &&
      !["erc721", "erc1155", "metaplex", "other"].includes(nft.contractStandard)
    ) {
      addError(
        errors,
        "extensions.nft.contractStandard must be erc721, erc1155, metaplex, other, or empty."
      );
    }

    if (nft.enabled && nft.mintStatus === "not_planned") {
      addError(
        errors,
        "extensions.nft.mintStatus cannot be not_planned when NFT data is enabled."
      );
    }

    if (nft.mintStatus === "minted") {
      const hasTokenReference = Boolean(
        nft.identifiers?.contractAddress ||
          nft.uris?.tokenUri ||
          nft.uris?.marketplaceUrl
      );
      if (!hasTokenReference) {
        addError(
          errors,
          "Minted NFT packets should include a contract address, token URI, or marketplace URL."
        );
      }
    }
  }

  if (packet.portability?.artistOwned !== true) {
    addError(errors, "portability.artistOwned must be true.");
  }

  if (!isObject(packet.portability?.adapterStatus)) {
    addError(errors, "portability.adapterStatus must be an object.");
  } else {
    REQUIRED_ADAPTER_STATUS_KEYS.forEach((key) => {
      if (!packet.portability.adapterStatus[key]) {
        addError(errors, `portability.adapterStatus.${key} is required.`);
      }
    });
  }

  return errors;
}

const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: orp-validate ./path/to/open-release-packet.json");
  process.exit(2);
}

const absolutePath = path.resolve(process.cwd(), filePath);
let packet;

try {
  packet = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
} catch (error) {
  console.error(`Could not read or parse ${absolutePath}`);
  console.error(error.message);
  process.exit(2);
}

const errors = validatePacket(packet);

if (errors.length) {
  console.error(`Open Release Packet validation failed for ${absolutePath}`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Open Release Packet v0.1 looks valid: ${absolutePath}`);
