// [LIT] Import depuis node_modules/lit (géré par Vite)
import { LitElement, html, css } from 'lit';

// [JS + LIT] Classe du composant
export class InfoTag extends LitElement {
  // [LIT] CSS isolé dans le Shadow DOM
  static styles = css`
    /* [WEB COMPONENT + CSS] :host cible la balise <info-tag> elle-même */
    :host {
      display: inline-block;
      font-family: var(--tag-font, system-ui, sans-serif);
    }

    .pilule {
      display: inline-flex;
      align-items: center;
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      background: var(--tag-bg, #eef2ff);
      color: var(--tag-color, #4f46e5);
      border: 1px solid var(--tag-border, #c7d2fe);
    }
  `;

  // [LIT] Rendu HTML réactif
  render() {
    // [WEB COMPONENT] <slot> reçoit le texte placé entre <info-tag>...</info-tag>
    return html`<span class="pilule"><slot></slot></span>`;
  }
}

// [WEB COMPONENT NATIF] Garde contre la double définition
if (!customElements.get('info-tag')) {
  customElements.define('info-tag', InfoTag);
}