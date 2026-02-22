// Only run auto-detect on the homepage
const path = window.location.pathname;
if (path !== "/" && path !== "/index.html") {
  console.log("Auto-detect skipped (not homepage)");
  return;
}

window.addEventListener("load", () => {

  if (window.location.search.includes("noroute")) {
    console.log("Routing disabled via ?noroute");
    return;
  }

  if (sessionStorage.getItem("manual-lane-selected") === "true") {
    console.log("Manual lane previously selected — skipping auto-route");
    return;
  }

  document.querySelectorAll("#manual a").forEach(a => {
    a.addEventListener("click", () => {
      sessionStorage.setItem("manual-lane-selected", "true");
    });
  });

  const params = new URLSearchParams(window.location.search);
  const role = params.get("role");

  if (role) {
    window.location.href = `/lanes/${role}.html`;
    return;
  }

  if (params.has("me")) {
    window.location.href = "/lanes/gym.html";
    return;
  }

  const ua = navigator.userAgent.toLowerCase();

  if (ua.includes("windows")) {
    window.location.href = "/lanes/hire.html";
    return;
  }

  if (ua.includes("linux")) {
    window.location.href = "/lanes/code.html";
    return;
  }

  if (ua.includes("iphone") || ua.includes("ipad")) {
    window.location.href = "/lanes/social.html";
    return;
  }

  if (ua.includes("android")) {
    window.location.href = "/lanes/social.html";
    return;
  }

});
