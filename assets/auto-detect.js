/* ============================================================
   AUTO-DETECT ROUTER — FINAL, STABLE, HOMEPAGE-ONLY
   ============================================================ */

window.addEventListener("DOMContentLoaded", () => {

  // 1. Only run on homepage
  const path = window.location.pathname;
  if (path !== "/" && path !== "/index.html") {
    console.log("Auto-detect skipped (not homepage)");
    return;
  }

  // 2. Manual bypass for testing
  if (window.location.search.includes("noroute")) {
    console.log("Routing disabled via ?noroute");
    return;
  }

  // 3. If user manually clicks a lane, never auto-route again
  if (sessionStorage.getItem("manual-lane-selected") === "true") {
    console.log("Manual lane previously selected — skipping auto-route");
    return;
  }

  // 4. Detect manual lane clicks
  const manualLinks = document.querySelectorAll("#manual a");
  if (manualLinks.length > 0) {
    manualLinks.forEach(a => {
      a.addEventListener("click", () => {
        sessionStorage.setItem("manual-lane-selected", "true");
      });
    });
  }

  // 5. URL parameter override (?role=hire, ?role=code, etc.)
  const params = new URLSearchParams(window.location.search);
  const role = params.get("role");

  if (role) {
    console.log(`Routing via ?role=${role}`);
    window.location.href = `/lanes/${role}.html`;
    return;
  }

  // 6. Personal override (?me)
  if (params.has("me")) {
    console.log("Routing to gym lane via ?me");
    window.location.href = "/lanes/gym.html";
    return;
  }

  // 7. Device-based fallback
  const ua = navigator.userAgent.toLowerCase();

  if (ua.includes("windows")) {
    console.log("Detected Windows → hire lane");
    window.location.href = "/lanes/hire.html";
    return;
  }

  if (ua.includes("linux")) {
    console.log("Detected Linux → code lane");
    window.location.href = "/lanes/code.html";
    return;
  }

  if (ua.includes("iphone") || ua.includes("ipad")) {
    console.log("Detected iOS → social lane");
    window.location.href = "/lanes/social.html";
    return;
  }

  if (ua.includes("android")) {
    console.log("Detected Android → social lane");
    window.location.href = "/lanes/social.html";
    return;
  }

  console.log("No routing rule matched — staying on homepage");
});
