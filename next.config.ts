import type { NextConfig } from "next";
import { createRequire } from "node:module";

const { version: nextVersion } = createRequire(import.meta.url)("next/package.json");

const nextConfig: NextConfig = {
  // the intro terminal prints the Next.js version that is actually installed
  env: { NEXT_VERSION: nextVersion },
};

export default nextConfig;
