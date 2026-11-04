import { config } from "@repo/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config} */
export default [
  { ignores: ["dist/**", ".astro/**", "public/**", "src/env.d.ts"] },
  ...config,
];
