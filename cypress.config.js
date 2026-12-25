import { defineConfig } from "cypress";

export default defineConfig({
  projectId: '77vmng',
  e2e: {
    experimentalRunAllSpecs: true,
    setupNodeEvents() {
      // implement node event listeners here
    },
  },
});
