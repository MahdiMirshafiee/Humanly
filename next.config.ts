import type { NextConfig } from "next";
const config: NextConfig = {
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "cookie", key: "language", value: "en" }],
        destination: "/en",
        permanent: false,
      },
      { source: "/", destination: "/fa", permanent: false },
    ];
  },
};
export default config;
