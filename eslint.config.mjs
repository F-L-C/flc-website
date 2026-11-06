import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // React 19 ship two tighter rules. Both are legitimate patterns in
      // animation / IntersectionObserver / pathname-sync code; we acknowledge
      // them as warnings rather than errors so CI stays green.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",

      // Three.js mount effects and GSAP contexts read refs at render time by
      // design — the React 19 "refs during render" rule flags this; downgrade
      // to a warning.
      "react-hooks/refs": "warn",

      // We only use <img> where next/image doesn't fit (dynamic URLs with
      // unknown dimensions, inline SVG patterns). Warn rather than block.
      "@next/next/no-img-element": "warn",

      // Apostrophes inside JSX copy are intentional — don't force &apos; everywhere.
      "react/no-unescaped-entities": "warn",
    },
  },
]);

export default eslintConfig;
