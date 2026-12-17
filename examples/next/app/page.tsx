"use client";
import { useState } from "react";
import { Badge, Button, Card, FormFields, DesignDefaults } from "@hoangha/ui";
import {
  WorkManager,
  blank,
  dayKey,
  type View,
  type WorkItem,
} from "@hoangha/ui/work";
import { appTitle, options } from "./settings";
import { Logo } from "@hoangha/ui/logo";
export default function ServiceDesk() {
  const [view, changeView] = useState<View>("kanban");
  const [items, save] = useState<WorkItem[]>([]);
  return (
    <main className="pad stack">
      <Card className="stack" padding="md">
        <div className="row">
          <span className="primary">
            <Logo />
          </span>
          <h1>{appTitle}</h1>
          <Badge tone="info">{items.length}</Badge>
        </div>
        <form
          className="stack"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const title = String(data.get("title") ?? "").trim();
            if (!title) return;
            const item = {
              ...blank(dayKey(new Date())),
              id: crypto.randomUUID(),
              title,
              category: Number(data.get("category")),
            };
            save([item, ...items]);
            event.currentTarget.reset();
          }}
        >
          <FormFields
            columns={2}
            fields={[
              { name: "title", label: "Nội dung", required: true },
              {
                name: "category",
                kind: "select",
                label: "Dịch vụ",
                required: true,
                options: options.categories.map((label, i) => ({
                  label,
                  value: String(i),
                })),
                defaultValue: "0",
              },
            ]}
          />
          <div>
            <DesignDefaults
              overrides={{ buttonVariant: "solid", buttonSize: "md" }}
            >
              <Button type="submit">Tạo phiếu</Button>
            </DesignDefaults>
          </div>
        </form>
      </Card>
      <WorkManager
        items={items}
        onChange={save}
        options={options}
        view={view}
        onViewChange={changeView}
      />
    </main>
  );
}
