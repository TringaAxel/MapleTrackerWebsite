// On every page: remembers the language a visitor picks, and points "Get the app" at the store of their phone.
(() => {
  const STORES = {
    ios: "https://apps.apple.com/ca/app/maple-tracker/id6758927692",
    android: "https://play.google.com/store/apps/details?id=com.axeltringa.mapletracker"
  };

  // The built pages read this choice before they show: an English page sends a visitor who chose French to its
  // French version, and a visitor who chose English stays on it whatever their browser prefers.
  document.querySelectorAll("a[data-language]").forEach(link => {
    link.addEventListener("click", () => {
      try { localStorage.setItem("maple-tracker-language", link.dataset.language); } catch (_) {}
    });
  });

  const agent = navigator.userAgent || "";
  const store = /android/i.test(agent) ? STORES.android : /iphone|ipad|ipod/i.test(agent) ? STORES.ios : null;
  if (store) document.querySelectorAll("[data-store-link]").forEach(link => link.setAttribute("href", store));
})();
