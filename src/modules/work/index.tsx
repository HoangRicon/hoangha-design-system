"use client";
import Link from "next/link";
import { WorkManager, type View } from "@/ui/work";
import { PageSkeleton } from "@/ui/page-loading";
import { useWork } from "./use-work";
import { useTheme } from "@/ui/theme";
export const team = [
  {
    name: "Dean Hogan",
    role: "Product Design",
    photo: "/images/avatars/1.png",
  },
  { name: "Hilda Rice", role: "Engineering", photo: "/images/avatars/2.png" },
  {
    name: "Andrew O’Brien",
    role: "Quality Assurance",
    photo: "/images/avatars/3.png",
  },
  { name: "Eleanor Price", role: "Marketing", photo: "/images/avatars/4.png" },
  { name: "Carl Oliver", role: "Operations" },
];

export default function Workbench({ view }: { view: View }) {
  const { items, save, unavailable } = useWork();
  const { t } = useTheme();
  if (!items)
    return (
      <PageSkeleton
        variant={view === "tasks" || view === "workload" ? "table" : view}
      />
    );
  return (
    <WorkManager
      view={view}
      items={items}
      onChange={save}
      options={{ team, manageColumns: true }}
      notice={
        unavailable
          ? t(
              "Local storage unavailable. Changes last until you leave this view.",
              "Không thể lưu trên máy. Thay đổi chỉ giữ đến khi rời màn hình.",
            )
          : undefined
      }
      renderLink={(key, content, active) => (
        <Link
          key={key}
          href={"/" + key}
          aria-current={active ? "page" : undefined}
        >
          {content}
        </Link>
      )}
    />
  );
}
