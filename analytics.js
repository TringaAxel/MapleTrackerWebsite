// Visit statistics for mapletracker.ca, under the contract in analytics-events.json: an event is a name and nothing else.
(() => {
  const HOST = "https://us.i.posthog.com";
  // The public ingestion token of the PostHog project the apps send to. It can only write events.
  const PROJECT_TOKEN = "phc_tmyDJzNkVrGR8cmPRvbWWie3oPed2isRPR4TqzscdwBK";
  const SENT_FROM = ["mapletracker.ca", "www.mapletracker.ca"];
  const EVERY_EVENT = { "app": "maple_tracker", "$process_person_profile": false, "platform": "web", "environment": "production" };

  const page = document.body?.dataset.trackPage;
  const refused = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1";
  const automated = navigator.webdriver === true || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent || "");
  if (!page || !SENT_FROM.includes(window.location.hostname) || refused || automated) return;
  // The page is about to be replaced by its version in the visitor's language, which counts the visit itself.
  if (document.documentElement.dataset.leaving !== undefined) return;
  if (typeof window.fetch !== "function" || typeof window.crypto?.randomUUID !== "function") return;

  // Random, kept in memory for this page load only: never a cookie, never browser storage.
  const visit = window.crypto.randomUUID();

  function send(name) {
    window.fetch(`${HOST}/i/v0/e/`, {
      method: "POST",
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: PROJECT_TOKEN, event: name, distinct_id: visit, properties: EVERY_EVENT })
    }).catch(() => {});
  }

  function start() {
    send(`${page} : Page Viewed`);

    document.addEventListener("click", event => {
      const element = event.target instanceof Element ? event.target.closest("[data-track]") : null;
      if (!element || element.tagName === "DETAILS") return;
      send(`${page} : ${element.dataset.track} : ${element.dataset.trackAction || "Clicked"}`);
    });

    // toggle does not bubble, so it is caught on the way down.
    document.addEventListener("toggle", event => {
      const element = event.target;
      if (element instanceof HTMLDetailsElement && element.dataset.track && element.open) {
        send(`${page} : ${element.dataset.track} : Opened`);
      }
    }, true);
  }

  // A page the browser loads ahead of a visit counts only once it is shown.
  if (document.prerendering) document.addEventListener("prerenderingchange", start, { once: true });
  else start();
})();
