// ESLint 9 flat config (replaces .eslintrc.js).
// ESLint 10 waits until eslint-plugin-react, eslint-plugin-import (used by
// eslint-config-expo) and eslint-plugin-react-native support it.
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const prettierConfig = require("eslint-config-prettier/flat");
const reactNative = require("eslint-plugin-react-native");
const unusedImports = require("eslint-plugin-unused-imports");

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: [
      "dist/*",
      "dist-check/*",
      ".expo/*",
      "store/output/*",
      "store/screenshots/build/*",
    ],
  },
  {
    plugins: {
      "react-native": reactNative,
      "unused-imports": unusedImports,
    },
    rules: {
      "react-native/no-unused-styles": "error",
      "react-native/split-platform-components": "error",
      "react-native/no-inline-styles": "warn",
      "react-native/no-color-literals": "warn",
      "react-native/no-raw-text": "warn",
      "react-native/no-single-element-style-arrays": "error",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  {
    // Node scripts that build the store images.
    files: ["store/screenshots/*.mjs"],
    rules: { "no-console": "off" },
  },
]);
