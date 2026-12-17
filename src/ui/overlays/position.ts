"use client";
import { useCallback, useRef } from "react";
import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  shift,
  size,
} from "@floating-ui/dom";
import type { MenuProps } from "@mui/material/Menu";
import type { PopperProps } from "@mui/material/Popper";

const gap = 5,
  edge = 10;
// Trên ô nhập cần chừa thêm khoảng trống cho nhãn đã thu gọn.
const fieldGap = (placement: string) =>
  placement.startsWith("top") ? 12 : gap;
const bounds = { padding: edge, boundary: [] as Element[] };

// MUI Popover mặc định đẩy menu vào viewport mà không đổi phía khi chạm mép.
// Đo lại cả khi cuộn trong drawer, đổi kích thước hoặc mở bàn phím ảo.
export function useAnchoredMenu(anchor?: HTMLElement | null, limit = 320) {
  const field = useRef<HTMLDivElement>(null);
  const getAnchor = useCallback(
    () =>
      anchor ?? field.current?.querySelector<HTMLElement>(".MuiInputBase-root"),
    [anchor],
  );
  const release = useRef<(() => void) | undefined>(undefined);
  const paper = useCallback(
    (node: HTMLDivElement | null) => {
      release.current?.();
      const target = getAnchor();
      if (!node || !target) return;
      let canceled = false;

      const stop = autoUpdate(target, node, () => {
        void computePosition(target, node, {
          strategy: "fixed",
          placement: "bottom-start",
          middleware: [
            offset(({ placement }) =>
              field.current ? fieldGap(placement) : gap,
            ),
            flip({
              ...bounds,
              crossAxis: false,
              fallbackPlacements: ["top-start"],
            }),
            shift(bounds),
            size({
              ...bounds,
              apply({ availableHeight, availableWidth, rects }) {
                Object.assign(node.style, {
                  maxHeight:
                    Math.max(0, Math.min(limit, Math.floor(availableHeight))) +
                    "px",
                  maxWidth: Math.max(0, availableWidth) + "px",
                  ...(field.current
                    ? { width: rects.reference.width + "px", minWidth: "0" }
                    : {}),
                });
              },
            }),
          ],
        }).then(({ x, y, placement }) => {
          if (canceled) return;
          node.dataset.side = placement.split("-")[0];
          Object.assign(node.style, {
            left: Math.round(x) + "px",
            top: Math.round(y) + "px",
          });
        });
      });
      release.current = () => {
        canceled = true;
        stop();
      };
    },
    [getAnchor, limit],
  );
  const menu: Partial<MenuProps> = {
    anchorReference: "none",
    container: () =>
      getAnchor()?.closest<HTMLElement>(".dialog") ?? document.body,
    disableScrollLock: true,
    transitionDuration: { enter: 180, exit: 130 },
    slotProps: {
      paper: {
        ref: paper,
        className: "anchored-menu",
        style: { position: "fixed" },
      },
    },
  };
  return { field, menu };
}

// Popper tự đảo hướng. Chỉ cuộn phần danh sách trong khoảng trống còn lại.
export const comboModifiers: PopperProps["modifiers"] = [
  {
    name: "offset",
    options: {
      offset: ({ placement }: { placement: string }) => [
        0,
        fieldGap(placement),
      ],
    },
  },
  { name: "flip", options: { padding: edge } },
  { name: "preventOverflow", options: { padding: edge, altAxis: false } },
  {
    name: "availableHeight",
    enabled: true,
    phase: "beforeWrite",
    requires: ["flip"],
    fn: ({ state }) => {
      const rect = state.elements.reference.getBoundingClientRect();
      const viewport = window.visualViewport;
      const top = viewport?.offsetTop ?? 0;
      const room = state.placement.startsWith("top")
        ? rect.top - top
        : top + (viewport?.height ?? innerHeight) - rect.bottom;
      state.elements.popper.style.setProperty(
        "--list-height",
        Math.max(0, Math.floor(room) - fieldGap(state.placement) - edge - 3) +
          "px",
      );
    },
  },
];
