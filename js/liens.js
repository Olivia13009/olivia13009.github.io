/* ============================================================
   VOS LIENS : le seul endroit à modifier.
   Collez l'adresse complète entre les guillemets.
   Tant qu'un lien est vide, son bouton reste caché sur le site.
   ============================================================ */
const LIENS = {
  linkedin: "https://www.linkedin.com/in/olivia-quentin-marseille",
  biereDuPlongeur: ""    // à la mise en ligne : "https://www.labiereduplongeur.com"
};

document.querySelectorAll("[data-lien]").forEach(function (bouton) {
  const adresse = LIENS[bouton.dataset.lien];
  if (adresse) {
    bouton.href = adresse;
    bouton.hidden = false;
  }
});

/* Les mentions « Bientôt en ligne » disparaissent quand le lien est renseigné */
document.querySelectorAll("[data-attente]").forEach(function (texte) {
  texte.hidden = Boolean(LIENS[texte.dataset.attente]);
});

/* Effet parallax : les bulles montent quand on fait défiler la page */
const bulles = document.querySelector(".bulles");
const animationsReduites = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (bulles && !animationsReduites) {
  window.addEventListener("scroll", function () {
    bulles.style.transform = "translateY(" + window.scrollY * -0.35 + "px)";
  }, { passive: true });
}
