/** Passe la page du clair au sombre, et inversement. */
export function activerTheme() {
   const bouton = document.querySelector("#bouton-theme");

// Applique un thème et met à jour le texte du bouton
const appliquer = (estSombre) => {
    document.documentElement.classList.toggle("dark", estSombre);
    bouton.textContent = estSombre ? "Mode clair" : "Mode sombre";
};

// Au chargement : relit le dernier choix
appliquer(localStorage.getItem("theme") === "sombre");

// Au clic : inverse le thème, puis le note
bouton.addEventListener("click", () => {
    const estSombre = !document.documentElement.classList.contains("dark");
    appliquer(estSombre);
    localStorage.setItem("theme", estSombre ? "sombre" : "clair");
});
}