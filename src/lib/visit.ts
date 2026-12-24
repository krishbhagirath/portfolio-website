const SENT = "visit-sent";

/** Tells api/visit.js that someone is looking at the site. Once per tab, after a few seconds, on the deployed site only. */
export function reportVisit() {
  const { webdriver, globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (!import.meta.env.PROD || webdriver || globalPrivacyControl) return () => {};

  const timer = setTimeout(() => {
    try {
      if (sessionStorage.getItem(SENT)) return;
      sessionStorage.setItem(SENT, "1");
    } catch {
      /* private browsing: the server still sends at most one email per company per day */
    }
    let from = "";
    try {
      from = new URL(document.referrer).hostname;
    } catch {
      /* no referrer */
    }
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from: from === location.hostname ? "" : from }),
      keepalive: true,
    }).catch(() => {});
  }, 4000);
  return () => clearTimeout(timer);
}
