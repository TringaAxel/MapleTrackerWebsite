// On every page: remembers the language a visitor picks, switches between the dark and light themes, and points
// "Get the app" at the store of their phone.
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

  // The script at the top of each page has already picked the theme (a saved choice, else the system setting),
  // so the switch only flips it, saves it and shows itself: without scripts the page stays dark and has no switch.
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const showTheme = () => {
    const light = root.dataset.theme === "light";
    document.querySelectorAll("[data-theme-toggle]").forEach(button => button.setAttribute("aria-pressed", String(light)));
    if (themeColor) themeColor.setAttribute("content", light ? "#f8f6f1" : "#09090b");
  };
  document.querySelectorAll("[data-theme-toggle]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try { localStorage.setItem("maple-tracker-theme", root.dataset.theme); } catch (_) {}
      showTheme();
    });
  });
  showTheme();

  const agent = navigator.userAgent || "";
  const store = /android/i.test(agent) ? STORES.android : /iphone|ipad|ipod/i.test(agent) ? STORES.ios : null;
  if (store) document.querySelectorAll("[data-store-link]").forEach(link => link.setAttribute("href", store));
})();
