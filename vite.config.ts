import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.CI": JSON.stringify(false),
    "process.env.JEST_WORKER_ID": JSON.stringify(false),
    "process.env.NODE_ENV": JSON.stringify("development"),
  },
});
