/** Affiche un message quand on clique sur un ui-button. */
export function activerToast() {
    // Retrouve le toast dans la page
    const toast = document.querySelector(".toast");

    // À chaque clic dans la page, change le texte du toast
    document.addEventListener("click", (event) => {
    
    // Cherche si le clic vient d'un ui-button
    const bouton = event.target.closest("ui-button");

    // Si ce n'est pas un bouton, on s'arrête là
    if (!bouton) return;

    // Écrit le nom du bouton dans le toast
    toast.textContent = `Clic sur ${bouton.textContent.trim()}`;   
    
    let minuterie; // garde le compte à rebours en cours
    // Affiche le toast
    toast.classList.add("visible");

    // Relance le compte à rebours, puis cache le toast après 2,5 secondes
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
        toast.classList.remove("visible");
    }, 1500);
    });
}