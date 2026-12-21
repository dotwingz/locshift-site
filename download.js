// Points the download buttons at the newest release's installer.
// Falls back to the releases page if the GitHub API can't be reached.
(function () {
  var API = "https://api.github.com/repos/dotwingz/locshift-site/releases/latest";
  function set(selector, url) {
    if (!url) return;
    document.querySelectorAll(selector).forEach(function (a) { a.href = url; });
  }
  fetch(API, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (rel) {
      var assets = rel.assets || [];
      function find(suffix) {
        var a = assets.find(function (x) { return x.name.toLowerCase().endsWith(suffix); });
        return a && a.browser_download_url;
      }
      set(".download-link", find("-setup.exe"));
      set(".msi-link", find(".msi"));
      set(".zip-link", find("_portable.zip"));
      var v = (rel.tag_name || "").replace(/^v/, "");
      if (v) {
        document.querySelectorAll(".version-label").forEach(function (el) {
          el.textContent = "Version " + v + (el.closest(".cta-meta") ? " · Free" : " ·");
        });
      }
    })
    .catch(function () { /* keep the releases-page links */ });
})();
