const $ = (id) => document.getElementById(id);
const paths = {
  up: "M5 19 19 5M6 5H19V18",
  down: "M12 3v18m-7-7 7 7 7-7",

  wa: "M21.5 11.7a9.4 9.4 0 0 1-14.1 8.2L2 21.5l1.5-5.3a9.4 9.4 0 1 1 18-4.5Z M8 7q-2 2 2 6t6 2l.5-1.5-3-1.3-1 1q-2-1-3-3l1-1L9 7Z",
};
document
  .querySelectorAll("[data-icon]")
  .forEach(
    (i) =>
      (i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i.dataset.icon]}"/></svg>`),
  );
$("menu").onclick = () =>
  $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
document.querySelector("header").addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    $("nav").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
  }
});
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href =
    "https://wa.me/213551056785?text=" +
    encodeURIComponent(
      "Bonjour Hamza, je voudrais voir ma maquette gratuite (offre Flash 48 h).\nEntreprise : \nActivité : \nVille : \nInstagram ou site actuel (facultatif) : ",
    );
  a.target = "_blank";
  a.rel = "noopener";
});

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
if (motion.matches && "IntersectionObserver" in window) {
  const enter = new IntersectionObserver((entries, observer) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = entry.target;
      observer.unobserve(item);
      if (!motion.matches || entry.boundingClientRect.top < 0) continue;
      item.style.setProperty("--delay", Math.min(order++, 2) * 75 + "ms");
      item.classList.add("arrive");
    }
  });
  document
    .querySelectorAll(".project, .steps > div, .deal, #contact")
    .forEach((item) => enter.observe(item));
}
