import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const COMPONENTS = "presentation/components";

/** Forbids files in `layer` from importing the given layers (paths relative to src/). */
function boundary(layer, forbidden, message, extraPatterns = []) {
  return {
    name: `boundaries/${layer}`,
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: forbidden.flatMap((path) => [`@/${path}`, `@/${path}/**`]), message },
            // Otherwise `../../infrastructure/x` would bypass the rule above.
            { group: ["../*"], message: "Use the @/ alias instead of parent-relative imports." },
            ...extraPatterns,
          ],
        },
      ],
    },
  };
}

const noFramework = {
  group: ["next", "next/*", "react", "react-dom", "react/*"],
  message: "Domain and application code must not depend on the framework.",
};

const outerLayers = ["app", "infrastructure", "application"];
const atomicMessage =
  "Atomic design: a component may only import from lower levels (atoms < molecules < organisms < templates).";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
    },
  },

  // Clean architecture: dependencies point inwards.
  boundary(
    "domain",
    [...outerLayers, "presentation"],
    "Domain must not depend on any other layer.",
    [noFramework],
  ),
  boundary(
    "application",
    ["app", "infrastructure", "presentation"],
    "Application may only depend on domain.",
    [noFramework],
  ),
  boundary("infrastructure", ["app", "presentation"], "Infrastructure must not depend on the UI."),
  boundary("presentation/lib", outerLayers, "Presentation may only depend on domain."),
  boundary("presentation/config", outerLayers, "Presentation may only depend on domain."),

  // Atomic design: each level only uses the levels below it.
  boundary(
    `${COMPONENTS}/atoms`,
    [
      ...outerLayers,
      `${COMPONENTS}/molecules`,
      `${COMPONENTS}/organisms`,
      `${COMPONENTS}/templates`,
    ],
    atomicMessage,
  ),
  boundary(
    `${COMPONENTS}/molecules`,
    [...outerLayers, `${COMPONENTS}/organisms`, `${COMPONENTS}/templates`],
    atomicMessage,
  ),
  boundary(`${COMPONENTS}/organisms`, [...outerLayers, `${COMPONENTS}/templates`], atomicMessage),
  boundary(
    `${COMPONENTS}/templates`,
    outerLayers,
    "Templates receive data through props; fetch it in src/app.",
  ),

  // Must stay last: turns off rules that conflict with Prettier.
  prettier,
  globalIgnores([
    ".next/**",
    "dist/**",
    ".vinext/**",
    ".cloudflare/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
