"use client";
import { useState, useRef, useLayoutEffect, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import * as Pop from "@radix-ui/react-popover";
import * as Tip from "@radix-ui/react-tooltip";
import { Icon, IconButton } from "../actions";
export type AnchorOptions = {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  offset?: number;
};
export function Menu({
  trigger,
  items,
  children,
  side,
  align = "end",
  offset = 5,
}: AnchorOptions & {
  trigger: ReactNode;
  children?: ReactNode;
  items: {
    label: string;
    icon?: string;
    action: () => void;
    active?: boolean;
    disabled?: boolean;
  }[];
}) {
  return (
    <Dropdown.Root modal={false}>
      <Dropdown.Trigger asChild>{trigger}</Dropdown.Trigger>
      <Dropdown.Portal>
        <Dropdown.Content
          className="popup menu"
          align={align}
          side={side}
          sideOffset={offset}
          collisionPadding={10}
        >
          {items.map((i) => (
            <Dropdown.Item
              key={i.label}
              disabled={i.disabled}
              className={"option " + (i.active ? "selected" : "")}
              onSelect={i.action}
            >
              {i.icon && <Icon name={i.icon} size={20} />}
              {i.label}
            </Dropdown.Item>
          ))}
          {children}
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  );
}
export function Popover({
  trigger,
  children,
  side,
  align = "end",
  offset = 8,
}: AnchorOptions & {
  trigger: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Pop.Root open={open} onOpenChange={setOpen}>
      <Pop.Trigger asChild>{trigger}</Pop.Trigger>
      <Pop.Portal>
        <Pop.Content
          onClick={(e) => {
            if (
              (e.target as Element).closest(
                "a[href],[data-close-on-select] button",
              )
            )
              setOpen(false);
          }}
          className="popup"
          align={align}
          side={side}
          sideOffset={offset}
          collisionPadding={12}
        >
          {children}
        </Pop.Content>
      </Pop.Portal>
    </Pop.Root>
  );
}
export function Modal({
  open,
  onOpenChange,
  title,
  children,
  drawer = false,
  size,
  className = "",
  action,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: ReactNode;
  children: ReactNode;
  drawer?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  className?: string;
  action?: ReactNode;
}) {
  // Giữ kích thước hộp thoại khi dữ liệu biểu mẫu được xóa ngay lúc đóng.
  const previous = useRef({ title, children, action });
  useLayoutEffect(() => {
    if (open) previous.current = { title, children, action };
  }, [open, title, children, action]);
  const visible = open ? { title, children, action } : previous.current;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={"overlay " + className} />
        <Dialog.Content
          aria-describedby={undefined}
          data-size={size}
          onEscapeKeyDown={(event) => {
            // Radix bắt Escape trước MUI. Danh sách đang mở cần nhận phím này trước hộp thoại.
            if (
              event.target instanceof Element &&
              event.target.closest(
                '.MuiMenu-root, .MuiAutocomplete-root [aria-expanded="true"], .MuiPickersPopper-root',
              )
            ) {
              event.preventDefault();
            }
          }}
          className={"dialog " + (drawer ? "drawer " : "") + className}
        >
          <header className="modal-head">
            <Dialog.Title className="grow">{visible.title}</Dialog.Title>
            {visible.action}
            <Dialog.Close asChild>
              <IconButton name="x" label="Close" />
            </Dialog.Close>
          </header>
          {visible.children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Tooltip({
  label,
  side,
  align,
  offset = 6,
  delay = 150,
  children,
}: AnchorOptions & { delay?: number; label: string; children: ReactNode }) {
  return (
    <Tip.Provider delayDuration={delay}>
      <Tip.Root>
        <Tip.Trigger asChild>{children}</Tip.Trigger>
        <Tip.Portal>
          <Tip.Content
            sideOffset={offset}
            side={side}
            align={align}
            className="tooltip"
          >
            {label}
            <Tip.Arrow />
          </Tip.Content>
        </Tip.Portal>
      </Tip.Root>
    </Tip.Provider>
  );
}
