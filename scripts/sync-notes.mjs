// Copies the Year 3 / Term 1 notes out of the Obsidian vault into ./content
// so the app (and its Docker image) builds without needing the vault.
import fs from "node:fs";
import path from "node:path";

const VAULT_TERM =
  process.env.VAULT_TERM_DIR ??
  path.resolve("..", "Obsidian_Vault", "Western Engineering", "Third Year", "First Term");
const CONTENT = path.resolve("content");
const IMAGES = path.resolve("public", "vault-images");
const IMAGE_EXT = /\.(png|jpe?g|gif|svg|webp)$/i;

if (!fs.existsSync(VAULT_TERM)) {
  console.error(`Vault folder not found: ${VAULT_TERM}`);
  process.exit(1);
}

fs.rmSync(CONTENT, { recursive: true, force: true });
fs.rmSync(IMAGES, { recursive: true, force: true });
fs.mkdirSync(IMAGES, { recursive: true });

let notes = 0, images = 0;
function walk(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    if (entry.isDirectory()) walk(s, path.join(dest, entry.name));
    else if (entry.name.endsWith(".md")) {
      fs.mkdirSync(dest, { recursive: true });
      fs.copyFileSync(s, path.join(dest, entry.name));
      notes++;
    } else if (IMAGE_EXT.test(entry.name)) {
      fs.copyFileSync(s, path.join(IMAGES, entry.name));
      images++;
    }
  }
}

for (const course of fs.readdirSync(VAULT_TERM, { withFileTypes: true })) {
  if (course.isDirectory()) walk(path.join(VAULT_TERM, course.name), path.join(CONTENT, course.name));
}
console.log(`Synced ${notes} notes and ${images} images from ${VAULT_TERM}`);
