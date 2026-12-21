import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3211";
export default defineConfig({
  testDir: "./tests",
  use: { channel: "chrome", baseURL, reducedMotion: "reduce" },
  webServer: {
    command:
      "node --require ./tests/mock.cjs node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3211",
    url: baseURL,
    env: {
      SITE_URL: baseURL,
      RESEND_API_KEY: "test-only",
      INQUIRY_FROM: "sender@example.invalid",
      INQUIRY_TO: "sink@example.invalid",
      CLIENT_IP_HEADER: "x-test-client",
    },
  },
});
