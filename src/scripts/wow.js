import wowUrl from "wowjs/dist/wow.min.js?url";

export default function initWOW() {
  // WOW.js publica su constructor en window al cargar como script clásico.
  const script = document.createElement("script");
  script.src = wowUrl;
  script.onload = () => {
    new window.WOW({
      boxClass: "wow",
      animateClass: "animate__animated",
      offset: 100,
      mobile: true,
      live: true,
    }).init();
  };
  document.head.appendChild(script);
}
