import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { DesignSystemProvider } from "@hoangha/ui/provider";
import { createThemeScript } from "@hoangha/ui/preferences";
import "@hoangha/ui/fonts.css";
import "@hoangha/ui/styles.css";
import "@hoangha/ui/work.css";

import { config, appTitle } from "./settings";
export const metadata = {
  title: appTitle,
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={config.initialTheme.lang} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: createThemeScript(config) }}
        />
      </head>
      <body>
        <AppRouterCacheProvider>
          <DesignSystemProvider {...config}>{children}</DesignSystemProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
