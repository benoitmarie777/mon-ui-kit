/**
 * Composant    :   <ui-card>
 * Role         :   Carte qui regroupe du contenu.
 * 
 * Utilisation  :
 *   <ui-card variant="defaut" >  </ui-button>
 * 
 * Attributs    :
 *      variant       : "defaut" | "discrete" (defaut : "defaut" )
 *     interactive    :  Si elle est active la carte se soulève et la bordure s'éclaircit au survol
 */

import { LitElement, html, css } from 'lit' ;

export class UiCard extends LitElement {

    static properties = {
        variant : {type : String, reflect : true},
        interactive : {type : Boolean, reflect : true},
    };
       /** Styles encapsulés du composant, appliqués uniquement à l'intérieur du shadow DOM
        * Les couleurs et polices sont définies dans le fichier src/styles/tokens.css et sont accessibles via les variables CSS
        * Organisations des styles :
        *   1. Hôte          : :host, la balise <ui-card> elle-même
        *   2. Base commune  : .carte, forme partagée par toutes les variantes
        *   3. Variantes     : .defaut, .discrete (couleur du fond)
        *   4. Interactive   : .interactive, effet au survol
        *   5. Zones         : .entete, .contenu, .pied (les 3 parties de la carte)mé
        */

    static styles = css `

        /* ----- Hôte ----- */
        :host {
            display : block;
            font-family : var(--ui-police);
            color : var(--ui-texte);
        }
        
        .carte {
        display : flex ;
        flex-direction : column;
        height : 100%;
        border-radius : 16px;
        border : 1px solid var(--ui-bordure);
        transition : border-color 0.2s ease, transform 0.2s ease;
        }

        .defaut {
            background-color : var(--ui-surface);
        }

        .discrete {
            background-color : var(--ui-surface-discrete);
        }

        .interactive {
            cursor : pointer ;
        }
        .interactive:hover {
            border-color : var(--ui-anneau-focus);
            transform : translateY(-2px); 
        }
        .entete {
            padding : 1.25rem 1.25rem 0.75rem;
            font-weight : 600; 
            font-size:0.875rem"
        }
        .contenu {
            padding : 0 1.25rem 1.25rem ;
            flex :1 ;
            color : var(--ui-texte-attenuee);
            font-size : 0.875rem;
            line-height : 1.6;
        }
        .pied {
            padding : 0.875rem 1.25rem ;
            border-top : 1px solid var(--ui-bordure);
        }
    
    `;
    // Valeurs par defaut des proprietes
    constructor(){
        super();
        this.variant = "defaut" ;
        this.interactive = false;
    }

    render(){
        return html`
            <article
                part="card"
                class="carte ${this.variant} ${this.interactive ? "interactive" : ''} "
            >
            <div class="entete">
                <slot name="header"></slot>
            </div>
            <div class="contenu">
                <slot></slot>
            </div>
            <div class="pied">
                <slot name="footer"></slot>
            </div>
            </article>
        `;
    }


}
// Enregistre <ui-card> comme un composant web
if(!customElements.get('ui-card')){
    customElements.define('ui-card', UiCard);
}