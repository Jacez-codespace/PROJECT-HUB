// layout-core.js
export async function loadHTML(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Failed to load ${path}`);
    return await response.text();
  } catch (err) {
    console.error(err);
    return `<div style="padding:20px;color:red;">Error loading ${path}</div>`;
  }
}

export function inject(selector, html) {
  const target = document.querySelector(selector);
  if (!target) {
    console.warn(`inject(): selector not found: ${selector}`);
    return;
  }
  target.innerHTML = html;
}
