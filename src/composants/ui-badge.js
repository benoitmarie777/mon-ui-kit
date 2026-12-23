/**
 * Composant    :   <ui-badge>
 * Role         :   Badge reutilisable du UI Kit.
 * 
 * Utilisation  :
 *   <ui-badge variant="neutre" size="md"> Badge </ui-badge>
 * 
 * Attributs    :
 *      variant       : "neutre" | "succes" | "alerte" | "danger" | "info"  (défaut : "neutre" ).
 *      size          : "sm" | "md" (défaut : "md")
 *      point         : 
 */
import {LitElement, html, css} from 'lit';

export class UiBadge extends LitElement{
    /*Proprieté réactive du badge */
    static properties = {
        variant: {type : String, reflect:true},
        size: {type : String, reflect : true},
        point : {type : Boolean, reflect: true},
    }

    static styles = css`

        /* ----- Hôte ----- */

        :host {
            display : inline-block; 
            font-family : var(--ui-police);
           
        }

         /* ------------ Base commune à toutes les variantes du badge ------------ */

        span {
            padding : 2px 8px;
            font-size : 0.75rem;
            font-weight : 500 ;
            border-radius : 999px;
            display: inline-flex;    /* rond et texte côte à côte */
            align-items: center;     /* centrés en hauteur */
            gap: 0.375rem;           /* espace entre les deux */
            white-space : nowrap; 
        }
        
        /* ------------ Etat du badge ----------- */

        .neutre{
            background-color : var(--ui-badge-neutre-fond);
            color : var(--ui-badge-neutre-texte);    
        }
        .success{
            background-color : var(--ui-badge-success-fond);
            color : var(--ui-badge-success-texte);    
        }
        .alerte{
            background-color : var(--ui-badge-alerte-fond);
            color : var(--ui-badge-alerte-texte);    
        }
        .danger{
            background-color : var(--ui-badge-danger-fond);
            color : var(--ui-badge-danger-texte);    
        }
        .info{
            background-color : var(--ui-badge-info-fond);
            color : var(--ui-badge-info-texte);    
        }

        /* --------- taille police du badge --------- */

        .sm { font-size: 0.6875rem; padding: 1px 6px; }
        .md { font-size: 0.75rem; padding: 2px 8px; }

        /* ------------ Point indicateur ------------ */

        .point{
            width : 6px;
            height : 6px ;
            border-radius : 50%;
            background-color : currentColor ;
            flex-shrink : 0;
            padding : 0;
        }
            

    `;
    constructor(){
        super();
        this.variant = 'neutre';
        this.size ='sm';
        this.point = false;
    }
    // Dessine le badge
    render(){
        return html`
            <span
                    part="badge"
                    type="badge"
                    class="${this.variant} ${this.size} "
                    >
                    <!-- Slot pour le contenu du bouton --> 
                    ${this.point ? html`<span class="point" aria-hidden="true"></span>` : ''}
                    <slot></slot> 
                </span>
            `; 
    }

}
    // Enregistre <ui-button> comme un composant web
    if (!customElements.get('ui-badge')) {
        customElements.define('ui-badge', UiBadge);
    }