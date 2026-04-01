import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 2020,
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    extends: [
      reactHooks.configs.flat.recommended,
    ],
    rules: {
      "no-empty-pattern": "error",
      "import/no-unresolved": "error",
      "import/no-duplicates": "error",
      "import/no-useless-path-segments": "warn",
    }
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
  ]),
]);
