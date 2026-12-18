import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const source = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const destination = join(
  dirname(require.resolve("next/package.json")),
  "wasm",
  "@next",
  "swc-wasm-nodejs",
);
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });
console.log("Prepared the official Next.js WebAssembly compiler fallback.");
