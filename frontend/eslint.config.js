import js from "@eslint/js";
import globals from "globals";
import css from "@eslint/css";
import html from "@html-eslint/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    "dist",
    "node_modules",
    "playwright-report",
    "test-results"
  ]),
  {
    files: ["**/*.{js,mjs,cjs}"],
    ignores: ["**/dist/*.js"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: ["**/*.css"],
    ignores: ["**/dist/*.css"],
    plugins: { css },
    language: "css/css",
    extends: ["css/recommended"],
    rules: {
      "css/no-invalid-properties": ["error", { allowUnknownVariables: true }],
      "css/use-baseline": ["error", { allowProperties: ["backdrop-filter"]}]
    }
  },
  {
    files: ["**/*.html"],
    ignores: ["**/dist/*.html"],
    plugins: { html },
    language: "html/html",
    rules: {
      "html/no-duplicate-class": "error",
    },
  },
]);
