import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.discordapp.com" },
      { protocol: "https", hostname: "**.discord.com" },
    ],
  },
};

export default nextConfig;
