"use client";
import { useState } from "react";
import { Button, Card, CardHeader, Field, Modal, Avatar, Icon } from "@/ui";
import { useStored, useTheme } from "@/ui/theme";
import { members, avatar } from "@/features/data";
export function Messenger({ mail }: { mail: boolean }) {
  const { t } = useTheme(),
    [selected, select] = useState(0),
    [msg, set] = useState(""),
    [query, filter] = useState(""),
    [compose, show] = useState(false),
    [threads, save] = useStored<
      {
        name: string;
        subject: string;
        messages: { from: string; text: string }[];
      }[]
    >(
      mail ? "mail" : "chat",
      members.map(([name, role], i) => ({
        name,
        subject: [
          "Weekly sales report",
          "Design review",
          "Quarterly planning",
          "New project",
          "Invoice approval",
        ][i],
        messages: [
          {
            from: name,
            text: [
              "The weekly report is ready. Can you check the sales figures for June?",
              "Can we review the new component library this afternoon?",
              "The team meeting is scheduled for Friday.",
              "The new project is ready for review.",
              "Please review invoice #105.",
            ][i],
          },
        ],
      })),
    );
  const active = threads[selected];
  return (
    <Card className="messenger">
      <aside className="stack pad">
        {mail && (
          <Button onClick={() => show(true)}>{t("Compose", "Soạn thư")}</Button>
        )}
        <Field
          type="search"
          label={t("Search", "Tìm kiếm")}
          onChange={(e) => filter(e.target.value)}
          value={query}
        />
        {threads.map(
          (v, i) =>
            (v.name + v.subject)
              .toLowerCase()
              .includes(query.toLowerCase()) && (
              <button
                className={"option " + (selected === i ? "selected" : "")}
                key={i}
                onClick={() => select(i)}
              >
                <Avatar src={avatar(i)} />
                <span className="truncate">
                  {v.name}
                  <small className="truncate">
                    {mail ? v.subject : v.messages.at(-1)?.text}
                  </small>
                </span>
              </button>
            ),
        )}
      </aside>
      <div className="conversation">
        <CardHeader
          title={mail ? active.subject : active.name}
          subtitle={mail ? active.name : t("Online", "Trực tuyến")}
        />
        <div className="history stack pad">
          {active.messages.map(({ from, text }, i) => (
            <div key={i} className={"bubble " + (from === "Me" ? "mine" : "")}>
              <h3>{from}</h3>
              {text}
            </div>
          ))}
        </div>
        <form
          className="row pad wrap"
          onSubmit={(e) => {
            e.preventDefault();
            if (!msg.trim()) return;
            save(
              threads.map((thread, i) =>
                i !== selected
                  ? thread
                  : {
                      ...thread,
                      messages: [...thread.messages, { from: "Me", text: msg }],
                    },
              ),
            );
            set("");
          }}
        >
          <Field
            className="grow"
            required
            label={t("Write a message…", "Nhập tin nhắn…")}
            value={msg}
            onChange={(e) => set(e.target.value)}
          />
          <Button type="submit">
            <Icon name="send" size={18} />
            {t("Send", "Gửi")}
          </Button>
        </form>
        <small className="muted demo-note">
          {t(
            "Local demo · No messages leave this device",
            "Bản mẫu cục bộ · Không gửi tin ra ngoài",
          )}
        </small>
      </div>
      <Modal
        title={t("Compose", "Soạn thư")}
        open={compose}
        onOpenChange={show}
      >
        <form
          className="pad stack"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            save([
              {
                name: String(data.get("email")),
                subject: String(data.get("subject")),
                messages: [{ from: "Me", text: String(data.get("body")) }],
              },
              ...threads,
            ]);
            select(0);
            filter("");
            show(false);
          }}
        >
          <Field type="email" name="email" required label="Email" />
          <Field name="subject" required label={t("Subject", "Tiêu đề")} />
          <Field
            multiline
            label={t("Message", "Nội dung")}
            required
            name="body"
            rows={4}
          />
          <Button type="submit">{t("Save locally", "Lưu trên máy")}</Button>
        </form>
      </Modal>
    </Card>
  );
}
