import { RouteMeter } from "@/ui/feedback/route";
import type { Metadata } from "next";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "boxicons/css/boxicons.min.css";
import "@/ui/styles/tokens.css";
import "@/ui/styles/ui.css";
import "@/ui/styles/variants.css";
import "@/ui/layout/shell.css";
import "@/styles/dashboard.css";
import "@/styles/pages.css";
import "@/ui/styles/motion.css";
import "@/ui/styles/loading.css";
import { createThemeScript } from "@/ui/preferences";
import { DesignSystemProvider } from "@/ui/provider";
import { Shell } from "@/features/shell";
import { AttendanceProvider } from "@/modules/attendance/store";
import "@/modules/attendance/styles.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

import "@/styles/showcase.css";
import "@/ui/styles/components.css";
import "@/ui/styles/overlays.css";
import "@/ui/data-grid/grid.css";
import "@/modules/directory/directory.css";
import "@/modules/catalog/catalog.css";
import "@/ui/work/styles.css";
import { brand, designConfig } from "@/config";
export const metadata: Metadata = {
  title: { default: brand.name, template: "%s | " + brand.name },
  applicationName: brand.name,
  description:
    brand.name + " · Bộ giao diện quản trị và thư viện thành phần Next.js",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: createThemeScript(designConfig) }}
        />
      </head>
      <body>
        <RouteMeter />
        <AppRouterCacheProvider>
          <DesignSystemProvider {...designConfig}>
            <AttendanceProvider>
              <Shell>{children}</Shell>
            </AttendanceProvider>
          </DesignSystemProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
