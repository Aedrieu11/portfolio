// Server only: finds files you drop into /public, so no code edits are needed.
import fs from "node:fs";
import path from "node:path";

const pub = path.join(process.cwd(), "public");
const image = /\.(png|jpe?g|webp|gif|svg)$/i;

function list(dir: string, match: RegExp): string[] {
  const full = path.join(pub, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => match.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/${dir}/${encodeURIComponent(f)}`);
}

export const resumeUrl = () =>
  fs.existsSync(path.join(pub, "resume.pdf")) ? "/resume.pdf" : null;

export const profilePhoto = () =>
  ["profile.jpg", "profile.png", "profile.webp"]
    .filter((f) => fs.existsSync(path.join(pub, f)))
    .map((f) => `/${f}`)[0] ?? null;

export const gallery = (slug: string, folder: string) =>
  list(`projects/${slug}/${folder}`, image);

export const documents = (slug: string) =>
  list(`projects/${slug}/documents`, /\.(pdf|docx?|pptx?)$/i);

export const thumbnail = (slug: string) =>
  list(`projects/${slug}`, /^thumbnail\./i).filter((f) => image.test(f))[0] ?? null;
