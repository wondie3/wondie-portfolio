import fs from "node:fs";
import path from "node:path";

/** Returns /images/<dir>/<name>.svg if that file exists in /public, otherwise undefined. */
export function iconUrl(dir: "skills" | "social", name: string): string | undefined {
  const url = `/images/${dir}/${name}.svg`;
  return fs.existsSync(path.join(process.cwd(), "public", url.replace(/^\//, ""))) ? url : undefined;
}
