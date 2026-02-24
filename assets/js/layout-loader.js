// layout-loader.js
import { loadHTML, inject } from "./layout-core.js";

export async function applyLayout(contentPath) {
  // Load the layout shell
  const layoutHTML = await loadHTML("/layouts/default.html");

  // Replace the body with the layout, but keep preload class
  const preloadClass = document.body.className;
  document.body.innerHTML = layoutHTML;
  document.body.className = preloadClass;

  // Load the page content
  const contentHTML = await loadHTML(contentPath);

  // Inject content into the layout container
  inject("#page-content", contentHTML);

  // Remove preload after everything is ready
  requestAnimationFrame(() => {
    document.body.classList.remove("preload");
  });
}
