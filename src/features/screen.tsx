"use client";
import Link from "next/link";
import { Card } from "@/ui";
import { useTheme } from "@/ui/theme";
import { Dashboard, InvoiceTable } from "./dashboard";
import { Snippet } from "./snippets";
import { Library } from "./library";
import { Account, Forms } from "./forms";
import { views, type View } from "@/ui/work/model";
import { Messenger } from "@/modules/communications/messenger";
import { Permissions } from "@/modules/directory/permissions";
import {
  Academy,
  Analytics,
  Commerce,
  Logistics,
  PublicPages,
} from "./templates";
import { pages, formEntries, isAuthPage, shopEntries } from "./navigation";
import { ModuleLoading } from "./navigation-loading";
import dynamic from "next/dynamic";
const Attendance = dynamic(() => import("@/modules/attendance"), {
  loading: ModuleLoading,
});
const Users = dynamic(() => import("@/modules/directory"), {
  loading: ModuleLoading,
});
const Workbench = dynamic(() => import("@/modules/work"), {
  loading: ModuleLoading,
});
const Fields = dynamic(() => import("./fields-gallery"), {
  loading: ModuleLoading,
});
const AdvancedFields = dynamic(() => import("./advanced-fields"), {
  loading: ModuleLoading,
});
const Feedback = dynamic(() => import("./loading-gallery"), {
  loading: ModuleLoading,
});
const DataTables = dynamic(() => import("./table-gallery"), {
  loading: ModuleLoading,
});
const Recharts = dynamic(() => import("./recharts-gallery"), {
  loading: ModuleLoading,
});
const Foundation = dynamic(() => import("./foundation"), {
  loading: ModuleLoading,
});
const Variations = dynamic(() => import("./variations"), {
  loading: ModuleLoading,
});
const ExtendedAuth = dynamic(() => import("./auth-variants"), {
  loading: ModuleLoading,
});
const More = dynamic(() => import("./more"), { loading: ModuleLoading });
const Patterns = dynamic(() => import("./patterns"), {
  loading: ModuleLoading,
});
const Products = dynamic(() => import("@/modules/catalog"), {
  loading: ModuleLoading,
});
const Shop = dynamic(() => import("./shop"), { loading: ModuleLoading });
const Widgets = dynamic(() => import("./widgets"), { loading: ModuleLoading });
function Content({ slug }: { slug: string }) {
  if (["products", "add-product", "categories"].includes(slug))
    return <Products slug={slug} />;
  if (["pickers", "editor", "file-uploader"].includes(slug))
    return <AdvancedFields slug={slug} />;
  if (formEntries.some((row) => row[2] === slug) && slug !== "selection")
    return <Fields slug={slug} />;
  if (["progress", "loading", "spinners"].includes(slug))
    return <Feedback slug={slug} />;
  if (["colors", "shadows"].includes(slug)) return <Foundation slug={slug} />;
  if (["mui-table", "react-table"].includes(slug))
    return <DataTables slug={slug} />;
  if (slug === "recharts") return <Recharts />;
  if (["button-groups", "snackbar", "ratings"].includes(slug))
    return (
      <div className="examples">
        <Variations slug={slug} />
      </div>
    );
  if (
    [
      "advanced-cards",
      "gamification",
      "chart-cards",
      "card-actions",
      "analytics-charts",
    ].includes(slug)
  )
    return <Widgets slug={slug} />;
  if (
    shopEntries.some((e) => e[2] === slug) ||
    ["payment", "landing", "add-invoice", "edit-invoice", "user-view"].includes(
      slug,
    )
  )
    return <Shop slug={slug} />;
  if (
    [
      "cart-checkout",
      "checkout",
      "create-deal",
      "property-listing",
      "form-wizard",
      "validation",
    ].includes(slug)
  )
    return <Patterns slug={slug} />;
  if (slug === "more") return <More />;
  switch (slug) {
    case "without-menu":
    case "without-navbar":
    case "blank":
    case "container":
    case "fluid":
      return (
        <Card className="pad stack layout-sample">
          <p>
            {slug === "blank"
              ? "Blank layout"
              : slug === "container"
                ? "max-width · 1440px"
                : slug === "fluid"
                  ? "width · 100%"
                  : slug === "without-menu"
                    ? "Content + Navbar"
                    : "Content + Menu"}
          </p>
          <Link href="/layouts">← Layouts</Link>
        </Card>
      );
    case "crm":
      return <Dashboard />;
    case "analytics":
      return <Analytics />;
    case "pricing":
    case "help":
    case "faq":
      return <PublicPages slug={slug} />;
    case "email":
    case "chat":
      return <Messenger mail={slug === "email"} />;
    case "users":
    case "roles":
      return <Users rolePage={slug === "roles"} />;
    case "permissions":
      return <Permissions />;
    case "invoice":
    case "tables":
      return <InvoiceTable editable />;
    case "preview":
    case "ecommerce":
      return <Commerce slug={slug} />;
    case "courses":
    case "academy":
    case "course-details":
      return <Academy slug={slug} />;
    case "logistics":
    case "fleet":
    case "shipments":
      return <Logistics slug={slug} />;
    case "profile":
    case "settings":
      return <Account profile={slug === "profile"} />;
    case "selection":
    case "forms":
    case "wizard":
      return <Forms slug={slug} />;
    default:
      return (
        <>
          <Library slug={slug} />
          {[
            "buttons",
            "badges",
            "chips",
            "avatars",
            "alerts",
            "dialogs",
            "dialog-examples",
            "tabs",
            "lists",
            "pagination",
            "accordion",
            "toasts",
            "dropdowns",
            "timeline",
            "carousel",
            "typography",
            "tooltips",
          ].includes(slug) && (
            <div className="examples more-examples">
              <Variations slug={slug} />
            </div>
          )}
        </>
      );
  }
}
export function Screen({ slug }: { slug: string }) {
  const { t } = useTheme(),
    p = pages.find((row) => row[2] === slug)!;
  if (slug === "shifts") return <Attendance />;
  if (views.some(([key]) => key === slug))
    return <Workbench view={slug as View} />;
  if (isAuthPage(slug)) return <ExtendedAuth slug={slug} />;
  return (
    <>
      {!["crm", "analytics", "add-product", "products"].includes(slug) && (
        <div className="page-title row between wrap">
          <h1>{t(p[0], p[1])}</h1>
          {slug !== "inputs" && <Snippet slug={slug} />}
        </div>
      )}
      <Content key={slug} slug={slug} />
    </>
  );
}
