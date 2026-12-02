/* Pure Water Pros: contact intent and confirmed service-request measurement.
   No form contents, contact details or user-provided values are sent. */
(function () {
  "use strict";
  if (typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=G-51ZC01TNJ2";
    document.head.appendChild(tag);
    window.gtag("js", new Date());
    window.gtag("config", "G-51ZC01TNJ2");
  }

  document.addEventListener("click", function (event) {
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const method = href.startsWith("tel:") ? "phone" :
      href.startsWith("mailto:") ? "email" : href.startsWith("sms:") ? "sms" : "";
    if (method) {
      window.gtag("event", "contact_click", { contact_method: method, transport_type: "beacon" });
    } else if (link.dataset.socialProfile) {
      window.gtag("event", "social_profile_click", { social_platform: link.dataset.socialProfile });
    }
  });

  // Only contact.php's successful mail handoff includes this marker.
  // Remove it so refreshing the confirmation page does not count another lead.
  const url = new URL(window.location.href);
  if (url.pathname === "/thank-you.html" && url.searchParams.get("submitted") === "1") {
    url.searchParams.delete("submitted");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    window.gtag("event", "generate_lead", { method: "service_request" });
  }
})();
