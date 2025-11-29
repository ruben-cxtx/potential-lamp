// eslint.config.mjs
// @ts-check

import js from "@eslint/js";
import globals from "globals";

import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
  // Base JS rules from ESLint itself
  js.configs.recommended,

  // React’s own recommended rule sets (flat config, 2025 style)
  // https://github.com/jsx-eslint/eslint-plugin-react#flat-configs
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat["jsx-runtime"],

  // Accessibility rules (flat config)
  // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y#usage---flat-config-eslintconfigjs
  jsxA11y.flatConfigs.recommended,

  {
    // Apply to your source files
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: ["dist/**", "build/**"],

    languageOptions: {
      parser: tsParser,
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        // If you want type-aware rules later, point this at your tsconfig
        // project: true, // or ['./tsconfig.json']
      },
    },

    plugins: {
      "@typescript-eslint": tsPlugin,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },

    // Extra React Hooks rules (not all are included by default)
    // https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks
    rules: {
      // React Hooks recommended preset
      ...reactHooks.configs.recommended.rules,

      // Common React + TS tweaks
      "react/react-in-jsx-scope": "off", // Not needed in React 17+
      "react/prop-types": "off",        // Using TypeScript instead of PropTypes
    },

    settings: {
      react: {
        version: "detect", // Let eslint-plugin-react detect your React version
      },
    },
  },
];