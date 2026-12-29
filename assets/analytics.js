(function () {
  if (typeof window === "undefined") return;
  if (window.__TAURI_INTERNALS__) return; // Only count web visitors, not desktop/mobile app
  var host = (window.location.hostname || "").toLowerCase();
  if (host === "localhost" || host === "127.0.0.1" || host === "") return;

  var NS = "nguyenthanhazt-tech";
  var API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  var path = (window.location.pathname || "/").toLowerCase();
  var pageKey = "page-other";
  if (path === "/" || path === "/index.html") pageKey = "page-home";
  else if (path.indexOf("/mroffice/app") === 0) pageKey = "page-mroffice-app";
  else if (path.indexOf("/mroffice/stats") === 0) return; // Don't inflate stats when viewing dashboard
  else if (path.indexOf("/map/stats") === 0) return; // Don't inflate stats when viewing map dashboard
  else if (path.indexOf("/map") === 0) pageKey = "page-map";
  else if (path.indexOf("/mroffice") === 0) pageKey = "page-mroffice-landing";
  else if (path.indexOf("projects") !== -1) pageKey = "page-projects";

  var now = new Date();
  var dayKey =
    "day-" +
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0");

  function hitOnce(key) {
    var flag = "mrt_hit_" + key;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch (e) {}
    try {
      fetch(API + encodeURIComponent(key), { method: "GET", keepalive: true }).catch(function () {});
    } catch (e) {}
  }

  hitOnce("total-views");
  hitOnce(pageKey);
  hitOnce(dayKey);
})();
