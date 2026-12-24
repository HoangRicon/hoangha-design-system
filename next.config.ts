import type { NextConfig } from "next";
const pagesExport = process.env.HOANGHA_PAGES_EXPORT === "1";
const config: NextConfig = {
  output: pagesExport ? "export" : undefined,
  devIndicators: false,
  redirects: pagesExport
    ? undefined
    : async () => {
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
          {
            source: "/components/:slug",
            destination: "/:slug",
            permanent: false,
          },
          {
            source: "/foundation/:slug",
            destination: "/:slug",
            permanent: false,
          },
        ];
      },
  experimental: { cpus: 4 },
};
export default config;
