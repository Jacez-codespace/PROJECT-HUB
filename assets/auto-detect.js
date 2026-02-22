// URL parameter override
const params = new URLSearchParams(window.location.search);
const role = params.get("role");

if (role) {
  window.location.href = `/lanes/${role}.html`;
}

// Device-based fallback
const ua = navigator.userAgent.toLowerCase();

if (ua.includes("windows")) {
  window.location.href = "/lanes/hire.html";
}

if (ua.includes("linux")) {
  window.location.href = "/lanes/code.html";
}

if (ua.includes("iphone") || ua.includes("ipad")) {
  window.location.href = "/lanes/social.html";
}

if (ua.includes("android")) {
  window.location.href = "/lanes/social.html";
}

// Manual override for you
if (params.has("me")) {
  window.location.href = "/lanes/gym.html";
}
