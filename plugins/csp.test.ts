import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, it } from "vite-plus/test";

const read = (file: string) => readFile(new URL(`../${file}`, import.meta.url), "utf8");

it.each(["index.html", "folder.html"])(
  "allows the inline theme script of %s in the CSP",
  async (page) => {
    const script = (await read(page)).match(/<script>([\s\S]*?)<\/script>/)?.[1];
    expect(script).toBeDefined();
    const hash = createHash("sha256").update(script!).digest("base64");
    expect(await read("public/_headers")).toContain(`'sha256-${hash}'`);
  },
);
