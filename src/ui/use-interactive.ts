"use client";
import { useSyncExternalStore } from "react";

// HTML tĩnh đã có bố cục, nhưng cần đợi React gắn bộ lọc và sự kiện chọn tệp.
const subscribe = () => () => {};
const ready = () => true;
const pending = () => false;
export function useInteractive() {
  return useSyncExternalStore(subscribe, ready, pending);
}
