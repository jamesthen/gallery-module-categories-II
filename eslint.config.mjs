import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
  { 
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "warn",
    },
  },
  // 2️⃣ Node config for webpack files
  {
    files: [
      "webpack.*.js",
      "*.config.js"
    ],
    languageOptions: {
      sourceType: "script",
      globals: {
        require: "readonly",
        module: "readonly",
        __dirname: "readonly",
        process: "readonly"
      }
    }
  }
]);
