// src/lib/supabaseTypes.ts

// C'est ici que nous définirons toutes nos structures de données.

export interface Titre {
  isin: string;
  name: string | null;
  code: string | null;
  type: string | null;
  status: string | null;
  auction_date: string | null;
  maturity_date: string | null;
  maturity_months: number | null;
  valeur_nominale: number | null;
  remboursement: string | null;
  forme_titres: string | null;
  amount_offered: number | null;
  rendement_description: string | null;
  
  lieu_souscription: string | null;
  date_annonce_resultats: string | null;
  date_reglement: string | null;
  date_valeur: string | null;
  
  amount_allocated: number | null;
  yield_rate: string | null;
  svt_reseau: number | null;
  svt_soumissionnaires: number | null;
  montant_soumissions: number | null;
  taux_max_propose: string | null;
  taux_min_propose: string | null;
  taux_limite: string | null;
  taux_couverture: string | null;

  fichier_annonce_url: string | null;
  fichier_resultat_url: string | null;
  
  created_at: string;
}

export interface SVT {
  id: number;
  pays: string;
  nom: string;
  sigle: string | null;
  adresse?: string; // On peut rendre l'adresse optionnelle
}

export interface Document {
  id: number;
  title: string;
  description: string | null;
  category: string; // 'Annonce' | 'Résultat' | 'Rapport Annuel' | 'Réglementation'
  publication_date: string;
  file_url: string;
}

// structures de données pour le calendrier indicatif.
export interface CalendrierRow {
  id: number;
  type: 'annuel' | 'trimestriel' | 'mensuel';
  annee: number;
  periode: string | null;
  mois_label?: string | null; // Champs spécifiques Trimestriel et Mensuel
  file_url?: string | null;
  instrument?: string | null;
  
  // Champs spécifiques Trimestriel

  maturite?: string | null;
  date_annonce?: string | null;
  date_adjudication?: string | null;
  date_valeur?: string | null;
  date_echeance?: string | null;
  montant?: string | null;
  
  // Champs spécifiques Mensuel
  court_terme?: string | null;
  onc?: string | null;
  reglement?: string | null;
  long_terme?: string | null;
  moyen_terme?: string | null;
  
  // Champs spécifiques Annuel
  janv?: number | null;
  fevr?: number | null;
  mars?: number | null;
  avr?: number | null;
  mai?: number | null;
  juin?: number | null;
  juil?: number | null;
  aout?: number | null;
  sept?: number | null;
  oct?: number | null;
  nov?: number | null;
  dec?: number | null;
  total_annuel?: number | null; // Correspond au nom de la colonne SQL
}

// Structure de données pour l'historique
export interface HistoriqueItem {
  id: number;
  date: string;
  type_operation: string;
  volume_emis: number;
  taux_moyen: number;
}

// ... et toutes les autres interfaces que vous pourriez avoir (FaqItem, Document, etc.)