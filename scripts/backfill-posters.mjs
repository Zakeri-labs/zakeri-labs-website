// Gives every published portfolio video without a cover a WebP frame, so the grid shows an image
// instead of downloading the video. Dry run by default; --apply uploads (writes to production).
//   VIDEOS_API_TOKEN=... node scripts/backfill-posters.mjs [--apply]
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// sharp comes with Next; not every ffmpeg build can write WebP
const sharp = createRequire(import.meta.resolve("next/package.json"))("sharp");

const BASE = process.env.SITE_URL || "https://omanai.tech";
const apply = process.argv.includes("--apply");
const headers = { "x-api-key": process.env.VIDEOS_API_TOKEN, "content-type": "application/json" };

async function api(path, init) {
  const res = await fetch(BASE + path, { ...init, headers });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

async function cover(v) {
  const out = join(dir, `${v.id}.png`);
  execFileSync("render-one", [
    "ffmpeg",
    "-v",
    "error",
    "-threads",
    "3",
    "-ss",
    "0.5",
    "-i",
    v.storage_path,
    "-frames:v",
    "1",
    out,
  ]);
  const body = await sharp(out).webp({ quality: 80 }).toBuffer();
  console.log(v.code ?? v.id, `${Math.round(body.length / 1024)} KB`);
  if (!apply) return;
  const up = await api("/api/videos/upload-url", {
    method: "POST",
    body: JSON.stringify({ content_type: "image/webp" }),
  });
  const put = await fetch(up.upload_url, { method: "PUT", headers: up.headers, body });
  if (!put.ok) throw new Error(`upload: ${put.status}`);
  await api(`/api/videos/${v.id}`, {
    method: "PATCH",
    body: JSON.stringify({ poster_path: up.path }),
  });
}

const list = await api("/api/videos");
const todo = (list.videos ?? list).filter(
  (v) => v.published && !v.poster_path && v.storage_path?.startsWith("http"),
);
console.log(`${todo.length} video(s) without a cover`);
const dir = mkdtempSync(join(tmpdir(), "posters-"));
for (const v of todo) {
  try {
    await cover(v);
  } catch (e) {
    console.error(v.code ?? v.id, "skipped:", e.message);
  }
}
rmSync(dir, { recursive: true, force: true });
