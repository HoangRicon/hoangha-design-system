"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import { PageSkeleton, type LoadingLayout } from "../page-loading";
import { useDefaults } from "../foundation/defaults";
import { routeEvent } from "./route-event";
export function RouteMeter() {
  return <div className="route-meter" aria-hidden="true" />;
}
export function RouteLoading({
  path,
  layoutFor = () => "page",
  timeout = 30000,
}: {
  path: string;
  layoutFor?: (target: string) => LoadingLayout;
  timeout?: number;
}) {
  const { loadingDelay } = useDefaults();
  const [target, setTarget] = useState<string>();
  useLayoutEffect(() => {
    setTarget(undefined);
    let wait: number, limit: number;
    function reset() {
      window.clearTimeout(wait);
      window.clearTimeout(limit);
      setTarget(undefined);
    }
    function start(event: Event) {
      reset();
      const next = (event as CustomEvent<string>).detail;
      if (next === path) return;
      wait = window.setTimeout(() => setTarget(next), loadingDelay);
      limit = window.setTimeout(reset, timeout);
    }
    window.addEventListener(routeEvent, start);
    window.addEventListener("pageshow", reset);
    return () => {
      window.clearTimeout(wait);
      window.clearTimeout(limit);
      window.removeEventListener(routeEvent, start);
      window.removeEventListener("pageshow", reset);
    };
  }, [path, loadingDelay, timeout]);
  return target ? (
    <div className="sk-cover">
      <PageSkeleton variant={layoutFor(target)} />
    </div>
  ) : null;
}

export function LazyPlaceholder({ variant }: { variant: LoadingLayout }) {
  const { loadingDelay } = useDefaults();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), loadingDelay);
    return () => clearTimeout(timer);
  }, [loadingDelay]);
  return show ? (
    <div className="sk-module">
      <PageSkeleton variant={variant} />
    </div>
  ) : null;
}
