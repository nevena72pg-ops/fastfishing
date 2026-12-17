const path = require("path");

/** @type {import("next").NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async headers() {
    const noIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    // Match exact route segments and descendants, not public /captains or /za-kapetane.
    const nonIndexableRoutes = ["/admin", "/api", "/captain", "/conversation", "/inquiry"];
    if (process.env.VERCEL_ENV === "preview") {
      return [{ source: "/:path*", headers: noIndex }];
    }
    return nonIndexableRoutes.map((route) => ({
      source: route + "/:path*",
      headers: noIndex,
    }));
  },
};

module.exports = nextConfig;
