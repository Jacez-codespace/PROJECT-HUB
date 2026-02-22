/* ============================================================
   AUTO-DETECT ROUTER — CLEAN, SAFE, HOMEPAGE-ONLY
   ============================================================ */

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

// 3. URL parameter override (?role=hire, ?role=code, etc.)
const params = new URLSearchParams(window.location.search);
const role = params.get("role");

if (role) {
  console.log(`Routing via ?role=${role}`);
  window.location.href = `/lanes/${role}.html`;
  return;
}

// 4. Manual override for you (?me)
if (params.has("me")) {
  console.log("Routing to gym lane via ?me");
  window.location.href = "/lanes/gym.html";
  return;
}

// 5. Device-based fallback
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

// 6. Default fallback (if nothing matched)
console.log("No routing rule matched — staying on homepage");
