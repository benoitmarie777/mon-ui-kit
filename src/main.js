// Styles globaux : tokens, reset, body
import './styles/tokens.css' ;

// Style Specifique

import './styles/demo.css' ;

// Composants du UI Kit
import './composants/ui-button.js' ;
import './composants/ui-badge.js';
import './composants/ui-card.js';

// JavaScript
import { activerToast } from "./js/toast.js";
import {activerFormulaire} from "./js/formulaire.js"
import {activerTheme} from "./js/theme.js"


// Contenu de la page demo
document.querySelector('#app').innerHTML = `

    <header>
        <div class = "header-contenu" >
            <div class="title">
                <div class="logo">
                    <h3>UI</h3>
                </div>
                <h3>Web component</h3>
            </div>
            <div class="bouton">
                <ui-badge variant="info" size="md" point>Lit 3</ui-badge>
                <ui-button variant="outline" size="sm" id="bouton-theme">Mode sombre</ui-button>
            </div>
        </div>
    </header>
    <main>
        <section class="intro">
            
                <ui-badge variant="info" size="md">Design system</ui-badge>
            
            <h1> 
                Un design system de composants construit avec Lit.
            </h1>
            <p>Des boutons, des badges et des cartes qui partagent les mêmes couleurs, les mêmes tailles et les mêmes règles. On les écrit une fois, puis on les utilise partout.</p>
        </section>

        <!-- Section Bouton -->

        <section>
            <div class="section-entete">
                <div class="section-texte">
                    <h2>Bouton</h2>
                    <p>Variantes principales, tailles et états interactifs.</p>
                </div>
                <ui-badge variant="neutre" size="sm">&lt;ui-button&gt;</ui-badge>
            </div>
            
            <div class="bouton-colonnes">
                <div class="vitrine">
                    <div class="groupe">
                        <p class="groupe-titre">Variantes</p>
                        <ui-button variant="primary"> Demander une démo </ui-button>
                        <ui-button variant="accent"> Commencer </ui-button>
                        <ui-button variant="secondary"> Documentation  </ui-button> 
                        <ui-button variant="outline"> En savoir plus </ui-button>
                        <ui-button variant="ghost"> Annuler </ui-button>
                        <ui-button variant="danger"> Supprimer </ui-button>
                    </div>
                    <div class="groupe">
                        <p class="groupe-titre">Tailles</p>
                        <ui-button variant="primary" size="sm"> Petit </ui-button>
                        <ui-button variant="primary"> Standard </ui-button>
                        <ui-button variant="primary" size="lg"> Grand format </ui-button>
                        
                    </div>
                    <div class="groupe">
                        <p class="groupe-titre">États & Icône</p>
                        <ui-button loading> Chargement </ui-button>
                        <ui-button variant="secondary" disabled> Désactivé </ui-button>
                        <ui-button variant="outline" > Exporter </ui-button>
                    
                    </div>
                </div>
                <div class="vitrine">
                    <div class="groupe">
                        <p class="groupe-titre">Tester en direct</p>
                        <div class="tester">
                            <ui-button variant="primary" id="bouton-test" size="md"> Demander une démo </ui-button>
                        </div>
                        <div class="formulaire">
                            <label>Variante
                                <select id="choix-variante">
                                    <option value="primary"> Principal </option>
                                    <option value="accent"> Important </option>
                                    <option value="secondary"> Secondaire </option>
                                    <option value="outline"> Contour </option>
                                    <option value="ghost"> Discret </option>
                                    <option value="danger"> Danger </option>  
                                </select> 
                            </label>
                            <label>Tailles
                                <select id="choix-tailles">
                                    <option value="sm"> Petite </option>
                                    <option value="md" selected> Moyenne </option>
                                    <option value="lg"> Grande </option>
                                </select>
                            </label>  
                            <label class="champ-large">Libellé
                                <input type="text" value="Demander une demo" id="choix-libelle">
                            </label>   
                            <div class="cases">
                                <label>
                                    <input type="checkbox"  id="choix-chargement">
                                    Chargement
                                </label>   
                                <label>
                                    <input type="checkbox"  id="choix-desactivee">
                                    Désactivé
                                </label>   
                                <label>
                                    <input type="checkbox"  id="choix-largeur">
                                    Toute la largeur
                                </label>
                            </div>     
                        </div>                 
                    </div>
                </div>
            </div>
        </section>

        
        <!-- Section Badge -->

        <section>
            <div class="section-entete">
                <div class="section-texte">
                    <h2>Badge</h2>
                    <p>Indicateurs de statut légers et discrets.</p>
                </div>
                <ui-badge variant="neutre" size="sm">&lt;ui-badge&gt;</ui-badge>
            </div>
            <div class="vitrine colonnes">
                <div class="groupe">
                    <p class="groupe-titre"> Variantes </p>
                
                    <ui-badge variant="neutre" size="md">Standard </ui-badge>
                    <ui-badge variant="info" size="md">Nouveau</ui-badge>
                    <ui-badge variant="success" size="md">Opérationnel</ui-badge>
                    <ui-badge variant="alerte" size="md">Bêta</ui-badge>
                    <ui-badge variant="danger" size="md">Alerte</ui-badge>
                
                </div>
                <div class="groupe">
                    <p class="groupe-titre"> Avec indicateur </p>
                
                    <ui-badge variant="neutre" size="md" point> Inactif </ui-badge>
                    <ui-badge variant="info" size="md" point > Synchronisé </ui-badge>
                    <ui-badge variant="success" size="md" point> En ligne </ui-badge>
                    <ui-badge variant="alerte" size="md" point> Maintenance </ui-badge>
                    <ui-badge variant="danger" size="md" point> Hors service </ui-badge>
                
                </div>
            </div>
        </section>

        
        <!-- Section Carte -->

        <section>
            <div class="section-entete">
                <div class="section-texte">
                    <h2>Carte</h2>
                    <p>Conteneur modulaire avec en-tête, corps et pied de carte.</p>
                </div>
                <ui-badge variant="neutre" size="sm">&lt;ui-card&gt;</ui-badge>
            </div>
            
            <div class = "cartes">
                <ui-card variant="defaut" interactive>
                        <div slot="header" class = "carte-titre">
                            <span > Composants </span>
                            <ui-badge variant="success" size="sm" point> Actif </ui-badge>
                        </div>    
                            <p> 
                                Des boutons, badges et cartes réutilisables, prêts à intégrer dans vos projets.
                            </p>
                            <div slot="footer" class="carte-actions">
                                <ui-button variant="ghost" size="sm"> Détails </ui-button>
                                <ui-button variant="primary" size="sm"> Configurer </ui-button>
                            </div>
                          
                </ui-card>
                <ui-card variant="discrete" interactive>
                    <div slot="header" class = "carte-titre">
                        <span > Jetons de design </span>
                        <ui-badge variant="info" size="sm"> Nouveau </ui-badge>
                    </div> 
                    <p> 
                        Couleurs, polices et espacements réunis au même endroit pour un style cohérent.
                    </p>
                    <div slot="footer" class="carte-actions">
                        <ui-button variant="outline"  size ="sm" full-width> Voir les jetons </ui-button>
                    </div>
                </ui-card>
                <ui-card variant="defaut" interactive>
                    <div slot="header"class = "carte-titre">
                        <span > Thème sombre</span>
                        <ui-badge variant="alerte" size="sm" point> Bêta </ui-badge>
                    </div> 
                    <p>
                        Passez du clair au sombre en un clic, sans modifier vos composants.
                    </p>
                    <div slot="footer" class="carte-actions">
                        <ui-button variant="accent" size="sm"> Activer </ui-button>
                    </div>
               </ui-card>
            </div>
        </section>
    </main>
    <div class ="toast">
        Clic sur Activer
    </div>

    `;
    activerToast(); // lance le toast, une fois la page affichée
    activerFormulaire();
    activerTheme();

