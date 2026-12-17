export const routeEvent = "business:navigate";
export function onRouterTransitionStart(url: string) {
  const target = new URL(url, location.href);
  window.dispatchEvent(
    new CustomEvent(routeEvent, { detail: target.pathname }),
  );
}
