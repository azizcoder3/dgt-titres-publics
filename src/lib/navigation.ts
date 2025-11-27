// src/lib/navigation.ts
export interface SubMenuItem {
  name: string;
  href: string;
}

export interface MenuItem {
  name: string;
  href: string;
  submenu?: (MenuItem | SubMenuItem)[];
}

export const navigationLinks: MenuItem[] = [
  // MENU PRINCIPAL 1: OPÉRATIONS
  {
    name: 'Opérations',
    href: '/', 
    submenu: [
      { name: 'Stratégie & Techniques d\'Émission', href: '/operations/techniques-emission' },
      // { name: 'Notre Stratégie d\'Émission', href: '/operations/strategie-emission' },
      { name: 'Dernières adjudications', href: '/operations/dernieres-adjudications' }, // Pointe vers l'onglet des résultats
      { name: 'Historique des adjudications', href: '/operations/historique-adjudications' },
      { name: 'Calendrier indicatif', href: '/operations/calendrier-indicatif' }, // Placeholder pour une future page/document
    ],
  },
  
  // MENU PRINCIPAL 2: ÉMISSIONS
  {
    name: 'Émissions',
    href: '/',
    submenu: [
      { name: 'Calendrier des émissions', href: '/titres-publics/calendrier' },
      { name: 'Annonces et Communiqués', href: '/titres-publics/emissions' },
      { name: 'Statistiques', href: '/titres-publics/statistiques' },
      // { name: 'Courbes de taux', href: '/titres-publics/statistiques#courbes' },
      { name: 'Simulateur d\'intérêt', href: '/titres-publics/simulateur' }, // Placeholder
    ],
  },
  
  // MENU PRINCIPAL 3: PUBLICATIONS (avec le sous-menu que vous aviez demandé)
  {
    name: 'Publications',
    href: '/titres-publics/documentation',
  },

  // MENU PRINCIPAL 4: INVESTIR (regroupe Intermédiaires et Souscrire)
  {
    name: 'Investir',
    href: '/',
    submenu: [
      {
        name: 'Intermédiaires',
        href: '#',
        submenu: [
          { name: 'Spécialistes en valeurs du trésor', href: '/intermediaries/svt' },
          { name: 'Établissements de crédit', href: '/intermediaries/etablissements-de-credit' },
          { name: 'Sociétés de gestion et d\'intermédiation', href: '/intermediaries/sgi' },
        ]
      },
      {
        name: 'Souscrire',
        href: '#',
        submenu: [
          { name: 'Pour les Entreprises', href: '/souscrire/entreprises' },
          { name: 'Pour les Particuliers', href: '/souscrire/particuliers' },
          { name: 'Avantages', href: '/souscrire/avantages' },
        ]
      },
      { name: 'Devenir investisseur', href: '/devenir-investisseur' }, // Placeholder
    ]
  },
  
  // MENU PRINCIPAL 5: AIDE
  {
    name: 'Aide',
    href: '/faq-guide',
  },
];