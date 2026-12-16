import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [{ source: "/projects/sourcetrail", destination: "/projects/starship-ai", permanent: true }];
  },
};

export default nextConfig;
