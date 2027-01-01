import type { NextConfig } from "next";

const rawPostHogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(
  /\/+$/,
  "",
);

const posthogHost =
  rawPostHogHost && /^https?:\/\//.test(rawPostHogHost)
    ? rawPostHogHost
    : "https://us.i.posthog.com";

const posthogAssetsHost = posthogHost.includes("://eu.")
  ? "https://eu-assets.i.posthog.com"
  : posthogHost.includes("://us.") ||
      posthogHost.includes("://app.posthog.com")
    ? "https://us-assets.i.posthog.com"
    : posthogHost;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: `${posthogAssetsHost}/static/:path*`,
      },
      {
        source: "/ingest/array/:path*",
        destination: `${posthogAssetsHost}/array/:path*`,
      },
      {
        source: "/ingest/:path*",
        destination: `${posthogHost}/:path*`,
      },
    ];
  },
};

export default nextConfig;
