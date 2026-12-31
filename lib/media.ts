import fs from "node:fs";
import path from "node:path";
import { projects } from "@/data/projects";

export interface ImageSize {
  width: number;
  height: number;
}

export interface ProjectMedia {
  screenshot: ImageSize | null;
  diagram: ImageSize | null;
}

const inPublic = (file: string) => path.join(process.cwd(), "public", file);

/** Reads width and height from a PNG header, or returns null when the file is missing. */
function pngSize(file: string): ImageSize | null {
  const full = inPublic(file);
  if (!fs.existsSync(full)) return null;
  const header = fs.readFileSync(full).subarray(0, 24);
  if (header.toString("latin1", 1, 4) !== "PNG") {
    throw new Error(`public${file} is not a PNG file. Export it as PNG and build again.`);
  }
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

export const diagramPath = (slug: string) => `/projects/${slug}-architecture.png`;

export function getProjectMedia(): Record<string, ProjectMedia> {
  return Object.fromEntries(
    projects.map((p) => [
      p.slug,
      { screenshot: pngSize(p.image), diagram: pngSize(diagramPath(p.slug)) },
    ]),
  );
}
