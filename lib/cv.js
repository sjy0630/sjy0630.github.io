import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export function getCvHref() {
  try {
    const pdf = fs.readFileSync(path.join(process.cwd(), "public", "cv.pdf"));
    // Give updated PDFs a new URL so browsers fetch the new file.
    const version = createHash("sha256").update(pdf).digest("hex").slice(0, 12);
    return `/cv.pdf?v=${version}`;
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}
