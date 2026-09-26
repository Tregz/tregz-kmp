#!/usr/bin/env node

import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const API_KEY = "AIzaSyDkUDGgSC-w-xe3PwwjiOXV2XedYpdVX6E";
const PROJECT_ID = "tremenz";
const STORAGE_BUCKET = "tremenz.appspot.com";

async function exportMixes() {
  console.log("Authenticating anonymously with Firebase...");
  const authRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ returnSecureToken: true }),
    }
  );
  if (!authRes.ok) {
    throw new Error(`Firebase Auth failed: ${authRes.status} ${authRes.statusText}`);
  }
  const { idToken } = await authRes.json();
  console.log("Firebase anonymous auth succeeded.");

  const collections = ["apero", "bistro", "club"];
  const result = {};

  for (const col of collections) {
    result[col] = [];
    console.log(`Fetching collection '${col}'...`);
    const listRes = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${col}`,
      { headers: { Authorization: `Bearer ${idToken}` } }
    );
    if (!listRes.ok) {
      console.error(`Failed to fetch collection ${col}: ${listRes.status}`);
      continue;
    }
    const listData = await listRes.json();
    const docs = listData.documents || [];

    for (const doc of docs) {
      const id = doc.name.split("/").pop();
      const fields = doc.fields || {};
      const name = fields.name?.stringValue || "";
      const type = fields.type?.stringValue || "";
      const year = parseInt(fields.year?.integerValue || "0", 10);
      const sono = fields.sono?.stringValue || null;
      const host = fields.host?.stringValue || null;

      // Resolve Firebase Storage download URL
      let posterUrl = null;
      if (name) {
        try {
          const posterPath = encodeURIComponent(`${col}/ps_${name}.jpg`);
          const metaRes = await fetch(
            `https://firebasestorage.googleapis.com/v0/b/${STORAGE_BUCKET}/o/${posterPath}`,
            { headers: { Authorization: `Bearer ${idToken}` } }
          );
          if (metaRes.ok) {
            const meta = await metaRes.json();
            if (meta.downloadTokens) {
              posterUrl = `https://firebasestorage.googleapis.com/v0/b/${STORAGE_BUCKET}/o/${posterPath}?alt=media&token=${meta.downloadTokens}`;
            }
          }
        } catch (e) {
          console.warn(`Storage URL resolution failed for ${col}/ps_${name}.jpg:`, e.message);
        }
      }

      // Fetch tracks subcollection ("list")
      const tracks = [];
      try {
        const tracksRes = await fetch(
          `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${col}/${id}/list`,
          { headers: { Authorization: `Bearer ${idToken}` } }
        );
        if (tracksRes.ok) {
          const tracksData = await tracksRes.json();
          const trackDocs = tracksData.documents || [];
          for (const tDoc of trackDocs) {
            const tId = tDoc.name.split("/").pop();
            const tFields = tDoc.fields || {};
            tracks.push({
              id: tId,
              artist: tFields.artist?.stringValue || "Undefined artist",
              title: tFields.title?.stringValue || "Undefined title",
              cut: tFields.cut?.stringValue || null,
              edition: tFields.edition?.stringValue || null,
              featuring: tFields.featuring?.stringValue || null,
              mix: tFields.mix?.stringValue || null,
            });
          }
        }
      } catch (e) {
        console.warn(`Failed to fetch tracks for ${col}/${id}:`, e.message);
      }
      tracks.sort((a, b) => a.id.localeCompare(b.id));

      result[col].push({
        id,
        name,
        path: col,
        type,
        year,
        sono,
        host,
        posterUrl,
        list: tracks,
      });
    }

    // Sort mixes within each category by year descending, then name
    result[col].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
  }

  const jsonContent = JSON.stringify(result, null, 2);

  const targetPaths = [
    resolve(ROOT, "mixes.json"),
    resolve(ROOT, "shared/src/jsMain/resources/mixes.json"),
    resolve(ROOT, "shared/src/androidMain/assets/mixes.json"),
  ];

  for (const target of targetPaths) {
    writeFileSync(target, jsonContent, "utf-8");
    console.log(`Saved: ${target}`);
  }

  console.log("Mixes export completed successfully.");
}

exportMixes().catch((err) => {
  console.error("Export failed:", err);
  process.exit(1);
});
