import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't pick up unrelated lockfiles.
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Add remote hosts here when wiring real photography (e.g. a CDN).
    remotePatterns: [],
  },
  async redirects() {
    return [
      // The Coding Academy page moved; keep old links and shares working.
      { source: "/coding", destination: "/codingacademy", permanent: true },
      // The calendar lives under Resources; Academics links to the same page.
      {
        source: "/academics/calendar",
        destination: "/resources/calendar",
        permanent: true,
      },
    ];
  },
  experimental: {
    // Admin image uploads go through server actions (default limit 1 MB).
    // Vercel caps request bodies at 4.5 MB, so the browser downsizes larger
    // photos before upload (components/admin/image-field.tsx).
    serverActions: { bodySizeLimit: "5mb" },
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
