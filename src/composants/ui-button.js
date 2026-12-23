/**
 * Composant    :   <ui-button>
 * Role         :   Bouton reutilisable du UI Kit.
 * 
 * Utilisation  :
 *   <ui-button variant="primary" size="md"> Commencer </ui-button>
 * 
 * Attributs    :
 *      variant       : "primary" | "accent" | "secondary" | "outline" | "ghost" |"danger" (defaut
 * : "primary" )
 *      size          : "sm" | "md" | "lg" (defaut : "md")
 *      disabled      : désactive le bouton
 *      loading       : affiche un indicateur de chargement 
 *      full-width    : le bouton prend toute la largeur 
 */

import { LitElement, html, css } from 'lit';

export class UiButton extends LitElement{
        /*Proprietes reactive de mon bouton */
        static properties = {
            variant: { type: String, reflect: true },
            size: { type: String, reflect: true},
            disabled: { type: Boolean, reflect: true },
            loading: { type: Boolean, reflect: true },
            fullWidth:{ type: Boolean, attribute: 'full-width', reflect: true },
       };
       /** Styles encapsules du composant, appliqués uniquement à l'intérieur du shadow DOM
        * Les couleurs et polices sont définies dans le fichier src/styles.css et sont accessibles via les variables CSS
        * Organisations des styles :
        *   1. Hôte         : :host, la balise <ui-button> elle-même
        *   2. Base commune : button, forme partagée par toutes les variantes
        *   3. États        : :active, :focus-visible, :disabled
        *   4. Tailles      : .sm, .md, .lg
        *   5. Variantes    : .primary, .accent, .secondary...
        *   6. Chargement   : .loader, indicateur animé
        */
       static styles = css`

        /* ----- Hôte ----- */

            :host {
                display : inline-block;
                font-family: var(--ui-police);
            } 
            :host([full-width]) {
                display: block;
                width: 100%;
            }
        
            /* ------------ Base commune à toutes les variantes ------------ */

            button {
                display: inline-flex;                   /* Utilisation de flexbox pour centrer le contenu */
                align-items: center; 
                justify-content: center;
                gap: 0.5rem;
                width: 100%;
                border-radius: 9999px;                  /* Forme arrondie (pilule) */
                border : 1px solid transparent;
                font-family: inherit;                   /* Par défaut, un bouton n'hérite pas de la police : on le force à l'utiliser */
                font-weight: 500;
                line-height: 1;
                cursor: pointer;
                transition: background-color 0.16s ease,  border-color 0.16s ease, transform 0.1s ease; /* Transition douce pour les changements de style */
                white-space : nowrap;
            }
            
            /* ------------ États du bouton ------------ */

            button:active:not(:disabled) {
                transform: scale(0.98); /* Effet de pression */
            }

            /*Accessibilité : focus-visible pour les utilisateurs de clavier */
            
            button:focus-visible {
                outline: none;
                box-shadow: 0 0 0 3px var(--ui-anneau-focus);
            }
            
            button:disabled {
                opacity: 0.45;
                cursor: not-allowed;
            }

            /* ------------ Tailles du bouton ------------ */

            .sm { font-size: 0.8125rem; padding: 0.5rem 0.95rem; }
            .md { font-size: 0.875rem; padding: 0.6875rem 1.25rem; }
            .lg { font-size: 0.9375rem; padding: 0.875rem 1.625rem; }

            /* ------------ Variantes du bouton ------------ */
            .primary {
                background-color: var(--ui-principale-fond);
                color: var(--ui-principale-texte);
            }
            .primary:hover:not(:disabled) {
                background-color: var(--ui-principale-survol);
            }
            .accent {
                background-color: var(--ui-accent-fond);
                color: var(--ui-accent-texte);
            }
            .accent:hover:not(:disabled) {
                background-color: var(--ui-accent-survol);
            }
            .secondary {
                background-color: var(--ui-secondaire-fond);
                color: var(--ui-secondaire-texte);
            }
            .secondary:hover:not(:disabled) {
                background-color: var(--ui-secondaire-survol);
            }

            /* ------------ Outline : fond transparent, seulement une bordure ------------ */
            
            .outline {
                background-color: transparent;
                color: var(--ui-texte);
                border-color: var(--ui-bordure);
            }
            .outline:hover:not(:disabled){
                background-color: var(--ui-secondaire-fond);
                border-color: var(--ui-bordure-survol)
            }
            
            /* ------------ Ghost : fond transparent, pas de bordure ------------ */
            .ghost {
                background-color: transparent;
                color: var(--ui-texte);
            }
            .ghost:hover:not(:disabled){
                background-color: var(--ui-secondaire-fond);
            }
            .danger {
                background-color: var(--ui-danger-fond);
                color: var(--ui-danger-texte);
                border-color : var(--ui-danger-bordure);
            }
            .danger:hover{
                background-color: var(--ui-danger-survol);
                color : var(--ui-principale-texte)   
            }
            /* ------------ Indicateur de chargement ------------ */
            .loader{
                width : 1em;
                height: 1em;
                border: 2px solid currentColor;
                border-right-color: transparent;
                border-radius : 50%;
                animation: tourner 0.7s linear infinite;
            }
            @keyframes tourner {
            to { transform: rotate(360deg);}
            }
                   
        `;

       // Valeurs par defaut des proprietes
       constructor() {
            super();
            this.variant = 'primary';
            this.size = 'md';
            this.disabled = false;
            this.loading = false;
            this.fullWidth = false;
        }        
        // Dessine le bouton
        // - disabled : désactivé si disabled ou en chargement
        // - aria-busy : dit au lecteur d'écran que le bouton charge
        render() {
            return html`
                <button
                    part="button"
                    type="button"
                    class="${this.variant} ${this.size} ${this.fullWidth ? 'full-width' : ''}"
                    ?disabled=${this.disabled || this.loading}
                    aria-busy=${this.loading ? 'true' : 'false'} 
                >
                    <!-- Affiche un indicateur de chargement si loading est vrai -->
                    ${this.loading ? html`<span class="loader" aria-hidden="true"></span>` : ''} 
                    
                    <!-- Slot pour le contenu du bouton --> 
                    <slot></slot> 
                </button>
            `; 
        }
    }
    // Enregistre <ui-button> comme un composant web
    if (!customElements.get('ui-button')) {
        customElements.define('ui-button', UiButton);
    }