"use client";
import { usePathname } from "next/navigation";
import { RouteLoading, LazyPlaceholder } from "@/ui/feedback/route";
import type { LoadingLayout } from "@/ui/page-loading";
export function layoutFor(path: string): LoadingLayout {
  const slug = path.split("/").pop() || "crm";
  if (["kanban", "calendar", "gantt"].includes(slug))
    return slug as LoadingLayout;
  if (["crm", "analytics", "ecommerce", "academy", "logistics"].includes(slug))
    return "dashboard";
  if (
    [
      "users",
      "tasks",
      "invoice",
      "products",
      "categories",
      "mui-table",
      "react-table",
      "workload",
      "shipments",
    ].includes(slug)
  )
    return "table";
  return slug.includes("chart") ? "chart" : "page";
}

export function NavigationLoading() {
  return <RouteLoading path={usePathname()} layoutFor={layoutFor} />;
}
export function ModuleLoading() {
  return <LazyPlaceholder variant={layoutFor(usePathname())} />;
}
