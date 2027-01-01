import type { NextConfig } from "next";
const { VERCEL_GIT_PROVIDER, VERCEL_GIT_REPO_OWNER, VERCEL_GIT_REPO_SLUG } =
  process.env;
const repo =
  VERCEL_GIT_PROVIDER === "github" &&
  VERCEL_GIT_REPO_OWNER &&
  VERCEL_GIT_REPO_SLUG
    ? "https://github.com/" + VERCEL_GIT_REPO_OWNER + "/" + VERCEL_GIT_REPO_SLUG
    : "";
const config: NextConfig = {
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
  env: { NEXT_PUBLIC_REPO_URL: process.env.NEXT_PUBLIC_REPO_URL || repo },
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
