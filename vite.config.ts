import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Removed allowedHosts to allow connections from any hostname
    hmr: {
      overlay: false,
    },
    watch: {
      // Use polling to avoid EMFILE errors on systems with low file descriptor limits
      usePolling: true,
      interval: 1000,
      // Exclude node_modules and other unnecessary directories from watching
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/dist/**",
        "**/build/**",
        "**/.next/**",
        "**/coverage/**",
        "**/bun.lockb",
        "**/package-lock.json",
      ],
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Split node_modules into separate chunks
          if (id.includes('node_modules')) {
            // React and React DOM
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            // React Router
            if (id.includes('react-router')) {
              return 'vendor-router';
            }
            // UI libraries (Radix UI, Framer Motion, etc.)
            if (id.includes('@radix-ui') || id.includes('framer-motion') || id.includes('lucide-react')) {
              return 'vendor-ui';
            }
            // Other vendor libraries
            return 'vendor';
          }
          // Split large components into their own chunks
          if (id.includes('/components/')) {
            // Social feed components
            if (id.includes('SocialFeed') || id.includes('CreatePost')) {
              return 'chunk-social';
            }
            // Temple detail components
            if (id.includes('TempleDetail') || id.includes('TempleGallery') || id.includes('TempleExperiences')) {
              return 'chunk-temple';
            }
            // Booking and event components
            if (id.includes('Booking') || id.includes('EventPlanning')) {
              return 'chunk-booking';
            }
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000, // Increase warning limit to 1MB
  },
}));
