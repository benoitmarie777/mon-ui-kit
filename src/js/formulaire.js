/** Relie le formulaire au bouton de test. */
export function activerFormulaire() {
    // Retrouve le bouton et la liste des variantes
    const bouton = document.querySelector("#bouton-test");
    const choixVariante = document.querySelector("#choix-variante");

    // Quand on choisit une variante, le bouton la prend
    choixVariante.addEventListener("change", () => {
        bouton.setAttribute("variant", choixVariante.value);
    });

    const choixTaille = document.querySelector("#choix-tailles");

    // Quand on choisit la taille le bouton la prend
    choixTaille.addEventListener("change",() => {
        bouton.setAttribute ( "size", choixTaille.value );

    });

    // Quand on choisit la taille le bouton la prend
    const choixLibelle = document.querySelector("#choix-libelle");

    choixLibelle.addEventListener("input",() => {
        bouton.setAttribute ( bouton.textContent = choixLibelle.value );

    });

    // Quand on coche les case, le bouton change
    const choixChargement = document.querySelector("#choix-chargement");

    choixChargement.addEventListener( "change", () =>{
        bouton.toggleAttribute("loading", choixChargement.checked);
    });

    const choixDesactivee = document.querySelector("#choix-desactivee");

    choixDesactivee.addEventListener( "change", () =>{
        bouton.toggleAttribute("disabled", choixDesactivee.checked);
    });
    const choixLargeur = document.querySelector("#choix-largeur");

    choixLargeur.addEventListener( "change", () =>{
        bouton.toggleAttribute("full-width", choixLargeur.checked);
    });

}