const cookieBanner = document.getElementById("cookieBanner");
const cookieAccept = document.getElementById("cookieAccept");

const isCookieAccepted = localStorage.getItem("cookieAccepted") === "true";

if (cookieBanner && !isCookieAccepted) {
  cookieBanner.classList.add("cookie-banner--show");
}

cookieAccept?.addEventListener("click", () => {
  localStorage.setItem("cookieAccepted", "true");
  cookieBanner?.classList.remove("cookie-banner--show");
});