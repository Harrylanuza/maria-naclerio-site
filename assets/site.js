/* Email address in the footer, shown as plain text (no link).
   It's filled in by the browser, so the address never appears in the page source.
   Most spam scrapers read raw HTML and never run JavaScript, so they don't see it.
   SET THE ADDRESS HERE (one place, used on every page): */
var EMAIL_USER   = "mnaclerio";
var EMAIL_DOMAIN = "ucla.edu";

document.querySelectorAll(".js-email").forEach(function (el) {
  el.textContent = EMAIL_USER + "@" + EMAIL_DOMAIN;
});
