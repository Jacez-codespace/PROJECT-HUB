// /assets/js/layout-home.js

export function initHomePage() {
  const main = document.getElementById("main-options");
  const expanded = document.getElementById("expanded-options");
  const toggle = document.getElementById("more-toggle");

  if (!main || !expanded || !toggle) {
    console.warn("Home page elements not found.");
    return;
  }

  toggle.addEventListener("click", () => {
    main.classList.add("hidden");
    main.classList.remove("visible");

    expanded.classList.remove("hidden");
    expanded.classList.add("visible");
  });
}

initHomePage();
