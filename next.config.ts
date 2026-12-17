import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/charts/recharts",
        destination: "/recharts",
        permanent: false,
      },
      {
        source: "/form-elements/text-field",
        destination: "/inputs",
        permanent: false,
      },
      {
        source: "/form-elements/:slug",
        destination: "/:slug",
        permanent: false,
      },
      { source: "/components/:slug", destination: "/:slug", permanent: false },
      { source: "/foundation/:slug", destination: "/:slug", permanent: false },
    ];
  },
  experimental: { cpus: 4 },
};
export default config;
