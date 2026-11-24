import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

// The marketplace distributes this directory directly, without an npm install.
await build({
  entryPoints: ["src/server.ts"],
  outfile: "dist/server.cjs",
  bundle: true,
  platform: "node",
  target: "node20",
  format: "cjs",
  minify: true,
  legalComments: "eof",
});

const notices = [];
for (const name of ["@modelcontextprotocol/server", "@modelcontextprotocol/core", "zod", "parse5", "entities"]) {
  const license = await readFile(`node_modules/${name}/LICENSE`, "utf8");
  notices.push(`${name}\n\n${license.trimEnd()}\n`);
}
await writeFile("dist/THIRD-PARTY-LICENSES.txt", notices.join("\n"));
