import type { NextConfig } from "next";

// Old Squarespace URLs -> new pages, so existing Google results and links keep working.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/works", permanent: true },
      { source: "/graphics", destination: "/works/pixels-prose", permanent: true },
      { source: "/copywriting", destination: "/works/pixels-prose", permanent: true },
      { source: "/photography", destination: "/works/lens-motion", permanent: true },
      { source: "/video-production-animation-photography", destination: "/works/lens-motion", permanent: true },
      { source: "/events", destination: "/works/showtime", permanent: true },
    ];
  },
};

export default nextConfig;
