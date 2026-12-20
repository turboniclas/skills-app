import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

// Architecture layers. Dependencies point inward only:
// app/actions -> services -> domain <- repositories. See CLAUDE.md.
const elements = [
  { type: "domain", pattern: "src/server/domain/**" },
  { type: "services", pattern: "src/server/services/**" },
  { type: "repositories", pattern: "src/server/repositories/**" },
  { type: "validation", pattern: "src/server/validation/**" },
  { type: "actions", pattern: "src/server/actions/**" },
  { type: "testing", pattern: "src/server/testing/**" },
  { type: "supabase", pattern: "src/lib/supabase/**" },
  { type: "components", pattern: "src/components/**" },
  { type: "app", pattern: "src/app/**" },
];

const FILE_LAYERS = new Set(["container", "proxy"]);
const selector = (layer) =>
  FILE_LAYERS.has(layer) ? { file: { categories: layer } } : { element: { type: layer } };

/** One policy per allowed target: `from` may import each layer in `to`. */
const allow = (from, to) =>
  to.map((target) => ({ from: selector(from), allow: { to: selector(target) } }));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements": elements,
      // Single files that act as their own layer.
      "boundaries/files": [
        { pattern: "src/server/container.ts", category: "container" },
        { pattern: "src/proxy.ts", category: "proxy" },
      ],
      "boundaries/include": ["src/**/*"],
      "import/resolver": { typescript: { alwaysTryTypes: true } },
    },
    rules: {
      "boundaries/dependencies": [
        2,
        {
          default: "disallow",
          policies: [
            ...allow("domain", ["domain"]),
            ...allow("services", ["services", "domain"]),
            ...allow("validation", ["validation", "domain"]),
            ...allow("repositories", ["repositories", "domain", "supabase"]),
            ...allow("testing", ["domain"]),
            ...allow("container", ["repositories", "domain", "supabase"]),
            ...allow("actions", ["actions", "services", "validation", "domain", "container"]),
            ...allow("app", ["app", "components", "actions", "services", "validation", "domain", "container"]),
            ...allow("components", ["components", "domain"]),
            ...allow("supabase", ["supabase"]),
            ...allow("proxy", ["supabase"]),
          ],
        },
      ],
    },
  },
  {
    // Inner layers stay framework-free.
    files: ["src/server/domain/**", "src/server/services/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["next", "next/*"], message: "No Next.js in domain/services." },
            { group: ["@supabase/*"], message: "Only repositories talk to Supabase." },
            { group: ["react", "react-dom"], message: "No React in domain/services." },
          ],
        },
      ],
    },
  },
  {
    // Tests may use in-memory fakes.
    files: ["src/**/*.test.ts"],
    rules: {
      "boundaries/dependencies": [
        2,
        {
          default: "disallow",
          policies: [
            ...allow("domain", ["domain", "testing"]),
            ...allow("services", ["services", "domain", "testing"]),
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
