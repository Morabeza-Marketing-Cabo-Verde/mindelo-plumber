/**
 * ESLint Flat Configuration
 *
 * This configuration uses ESLint 9+ flat config format (eslint.config.js)
 * to register the registry imports plugin and enforce pattern.
 *
 * @see https://eslint.org/docs/latest/use/configure/configuration-files
 */

import { defineConfig } from "eslint/config";
import registryImports from "./scripts/validators/eslint-registry-plugin.js";

export default defineConfig([
  {
    name: "template-registry-pattern",
    files: ["src/templates/**/*.jsx", "project/src/templates/**/*.jsx", "project/src/layouts/**/*.jsx"],
    plugins: {
      registryImports
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      "registryImports/no-relative-imports": ["error", {
        allowedRegistryPath: "@/components/registry"
      }]
    }
  }
]);
