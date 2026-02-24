// layout-router.js
import { applyLayout } from "./layout-loader.js";

export function route() {
  const path = window.location.pathname;

  // Homepage bypasses layout injection
  if (path === "/" || path === "/index.html") {
    return; // index.html loads normally
  }

  // All other pages use layout.js
  const contentPath = `/content${path.replace("/lanes", "")}`;
  applyLayout(contentPath);
}
