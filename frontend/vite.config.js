// Vite configuration file
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// This tells Vite to use the React plugin
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // frontend will run on this port
  },
});
