import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, relative } from "node:path";

const accountId = process.env.R2_ACCOUNT_ID;
const bucket = process.env.R2_BUCKET || "bulkreviewer-assets";

if (!accountId || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY) {
  console.error("Missing R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, or R2_SECRET_ACCESS_KEY");
  process.exit(1);
}

if (!existsSync(".next/static")) {
  console.error(".next/static not found. Run npm run build first.");
  process.exit(1);
}

const MIME_MAP = {
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
};

const client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const files = [];
for await (const file of walk(".next/static")) {
  files.push(file);
}

const CONCURRENCY = 8;
let uploaded = 0;

for (let index = 0; index < files.length; index += CONCURRENCY) {
  const chunk = files.slice(index, index + CONCURRENCY);
  await Promise.all(
    chunk.map(async (file) => {
      const rel = relative(".next/static", file).replaceAll("\\", "/");
      const key = `_next/static/${rel}`;
      const ext = extname(rel).toLowerCase();
      const body = await readFile(file);

      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: body,
          ContentType: MIME_MAP[ext] || "application/octet-stream",
          CacheControl: "public, max-age=31536000, immutable",
        }),
      );
      uploaded += 1;
    }),
  );
}

console.log(`Uploaded ${uploaded} static assets to r2://${bucket}/_next/static/`);
