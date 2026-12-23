import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    // Full runs with no cap saturate a developer laptop.
    maxWorkers: "50%",
    // Put include, environment, and setupFiles inside each project. Projects inherit root test
    // options and concatenate arrays such as include.
    projects: [
      {
        test: {
          // Unit tests: shared code and pure logic with many input cases (testing-strategy.md section 1).
          name: "node",
          environment: "node",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          // Integration tests: a screen rendered from its entry point, with only the data boundary stubbed.
          name: "jsdom",
          environment: "jsdom",
          include: ["src/**/*.test.tsx"],
          // Each file gets a new VM context in a reused worker, which ran faster than forks and threads.
          pool: "vmThreads",
          setupFiles: ["./src/test/setup.ts"],
        },
      },
    ],
  },
});
