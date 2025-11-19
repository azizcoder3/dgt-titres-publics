// src/lib/mockData.ts

// // Interface pour les SVT
// export interface SVT {
//   name: string;
//   address: string;
// }

export interface QuarterlyStats {
  trimestre: string;
  volumeLevé: number; // En milliards FCFA
  nbOperations: number;
}

// Données pour le graphique circulaire
export interface InstrumentDistribution {
  name: 'BTA' | 'OTA';
  value: number; // Montant total en milliards FCFA
  [key: string]: unknown;
}

// Interface enrichie pour les titres
export interface Titre {
  isin: string;
  name: string;
  code: string;
  type: 'BTA' | 'OTA';
  status: 'a_venir' | 'clos' | 'planifie';
  auction_date: string;
  maturity_date: string;
  maturity_months: number;
  valeur_nominale?: number;
  remboursement?: 'In fine';
  forme_titres?: 'Titres dématérialisés';
  
  // Champs pour l'annonce
  amount_offered?: number;
  rendement_description?: string;
  
  // Champs pour les résultats
  amount_allocated?: number;
  yield_rate?: string; // Taux moyen pondéré
  svt_reseau?: number;
  svt_soumissionnaires?: number;
  montant_soumissions?: number;
  taux_max_propose?: string;
  taux_min_propose?: string;
  taux_limite?: string;
  taux_couverture?: string;
}

// Données SVT (liste unique pour tout le site)
// export const svtList: SVT[] = [
//     { name: 'Afriland First Bank', address: 'BP 11834 Yaoundé (Cameroun)' },
//     { name: 'BGFI Bank - GE', address: 'BP 749 Malabo (Guinée Equatoriale)' },
//     { name: 'Crédit du Congo', address: 'BP 2470 Brazzaville (Congo)' },
//     { name: 'BSCA Bank Congo', address: 'BP 199 Brazzaville (Congo)' },
//     { name: 'Eco Bank - Congo', address: 'BP 2485 Brazzaville (Congo)' },
//     { name: 'Société Générale du Congo', address: 'BP 199 Brazzaville (Congo)' },
//     { name: 'Union Bank of Africa (UBA Congo)', address: 'BP 13534 Brazzaville (Congo)'},
// ];

// Données des titres mises à jour (votre liste + mes ajouts)
export const mockTitres: Titre[] = [
  // Émissions réalisées (clos) - Enrichies
  {
    isin: 'CG1200001531',
    name: 'Bons du Trésor Assimilables',
    code: 'BTA-26 16-OCT-2025',
    type: 'BTA',
    status: 'clos',
    auction_date: '2025-04-15',
    maturity_date: '2025-10-16',
    maturity_months: 6,
    valeur_nominale: 1000000,
    remboursement: 'In fine',
    forme_titres: 'Titres dématérialisés',
    amount_offered: 60000,
    rendement_description: 'Intérêts précomptés',
    amount_allocated: 34405,
    yield_rate: '6,73%',
    svt_reseau: 25,
    svt_soumissionnaires: 6,
    montant_soumissions: 34405,
    taux_max_propose: '7,00%',
    taux_min_propose: '6,00%',
    taux_limite: '7,00%',
    taux_couverture: '57,34%',
  },
  {
    isin: 'CG1200001689',
    name: 'Bons du trésor à 26 semaines',
    code: 'BTA 26-12 MARS 2026',
    type: 'BTA',
    status: 'a_venir',
    auction_date: '2025-09-09',
    maturity_date: '2026-03-12',
    maturity_months: 6,
    valeur_nominale: 1000000,
    remboursement: 'In fine',
    forme_titres: 'Titres dématérialisés',
    amount_offered: 5000,
    rendement_description: 'Les intérêts sont précomptés sur la valeur nominale des Bons',
  },
  // Le reste de vos données pour la pagination
  {
    isin: 'CG1200001655',
    name: 'Bons du Trésor Assimilables 26 semaines',
    code: 'BTA-26 19-FEVR-2026',
    type: 'BTA',
    status: 'clos',
    auction_date: '2025-08-19',
    maturity_date: '2026-02-19',
    maturity_months: 6,
    amount_offered: 5000,
    amount_allocated: 4243,
    yield_rate: '6,85%',
  },
  {
    isin: 'CG2A00000551',
    name: 'Obligations du Trésor à 2 ans',
    code: 'OTA-2A 2025',
    type: 'OTA',
    status: 'clos',
    auction_date: '2025-03-10',
    maturity_date: '2027-03-10',
    maturity_months: 24,
    amount_allocated: 15000,
    yield_rate: '5,50%',
  },
  {
    isin: 'CG1200001678',
    name: 'Bons du Trésor Assimilables 13 semaines',
    code: 'BTA-13 15-MAI-2025',
    type: 'BTA',
    status: 'clos',
    auction_date: '2025-02-15',
    maturity_date: '2025-05-15',
    maturity_months: 3,
    amount_allocated: 2800,
    yield_rate: '5,90%',
  },
  {
    isin: 'CG1200001660',
    name: 'Bons du Trésor Assimilables 52 semaines',
    code: 'BTA-52 30-JUIN-2026',
    type: 'BTA',
    status: 'clos',
    auction_date: '2025-01-20',
    maturity_date: '2026-01-20',
    maturity_months: 12,
    amount_allocated: 6200,
    yield_rate: '7,10%',
  },
  {
    isin: 'CG3A00000552',
    name: 'Obligations du Trésor à 3 ans',
    code: 'OTA-3A 2024',
    type: 'OTA',
    status: 'clos',
    auction_date: '2024-11-15',
    maturity_date: '2027-11-15',
    maturity_months: 36,
    amount_allocated: 20000,
    yield_rate: '6,25%',
  },
  {
    isin: 'CG3A00000672',
    name: 'Obligations du Trésor à 3 ans',
    code: 'OTA-3A 2025',
    type: 'OTA',
    status: 'a_venir',
    auction_date: '2025-09-15',
    maturity_date: '2028-09-15',
    maturity_months: 36,
    amount_offered: 10000,
  },
  {
    isin: 'CG_PLAN_Q4_1',
    name: 'Obligations du Trésor à 5 ans',
    code: 'OTA-5A 2026',
    type: 'OTA',
    status: 'planifie',
    auction_date: '2026-01-20',
    maturity_date: '2031-01-20',
    maturity_months: 60,
  },
  {
    isin: 'CG_PLAN_Q4_2',
    name: 'Bons du Trésor Assimilables 52 semaines',
    code: 'BTA-52 2026',
    type: 'BTA',
    status: 'planifie',
    auction_date: '2026-02-10',
    maturity_date: '2027-02-10',
    maturity_months: 12,
  },
];

export const mockQuarterlyStats: QuarterlyStats[] = [
  { trimestre: 'T1 2025', volumeLevé: 100, nbOperations: 9 },
  { trimestre: 'T2 2025', volumeLevé: 145, nbOperations: 11 },
  { trimestre: 'T3 2025', volumeLevé: 125, nbOperations: 10 },
  { trimestre: 'T4 2025', volumeLevé: 180, nbOperations: 12 },
];

export const mockInstrumentDistribution: InstrumentDistribution[] = [
  { name: 'BTA', value: 350 },
  { name: 'OTA', value: 200 },
];

export interface Document {
  id: string;
  title: string;
  description: string;
  category: 'Annonce' | 'Résultat' | 'Rapport Annuel' | 'Réglementation';
  publication_date: string;
  file_url: string; // Pour l'instant, un lien placeholder
}

export const mockDocuments: Document[] = [
  {
    id: 'doc-001',
    title: 'Communiqué d\'annonce - BTA 26 Semaines',
    description: 'Annonce de l\'émission CG1200001689 du 09 Septembre 2025.',
    category: 'Annonce',
    publication_date: '2025-09-02',
    file_url: '#',
  },
  {
    id: 'doc-002',
    title: 'Communiqué des résultats - BTA 26 Semaines',
    description: 'Résultats de l\'émission CG1200001531 du 15 Avril 2025.',
    category: 'Résultat',
    publication_date: '2025-04-15',
    file_url: '#',
  },
  {
    id: 'doc-003',
    title: 'Rapport Annuel 2024 du Marché des Titres Publics',
    description: 'Synthèse des opérations et performances du marché pour l\'année 2024.',
    category: 'Rapport Annuel',
    publication_date: '2025-03-01',
    file_url: '#',
  },
  {
    id: 'doc-004',
    title: 'Cadre réglementaire des Spécialistes en Valeurs du Trésor',
    description: 'Texte officiel définissant le rôle et les obligations des SVT.',
    category: 'Réglementation',
    publication_date: '2024-01-15',
    file_url: '#',
  },
  {
    id: 'doc-005',
    title: 'Communiqué des résultats - OTA 2 ans',
    description: 'Résultats de l\'émission CG2A00000551.',
    category: 'Résultat',
    publication_date: '2025-03-10',
    file_url: '#',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const mockFaqItems: FaqItem[] = [
  {
    question: 'Qu\'est-ce qu\'un Bon du Trésor Assimilable (BTA) ?',
    answer: 'Les BTA sont des titres de dette à court terme émis par l\'État pour financer ses besoins de trésorerie. Leur maturité est généralement inférieure à deux ans. Les intérêts sont "précomptés", ce qui signifie qu\'ils sont déduits du prix d\'achat. Vous achetez le bon à un prix inférieur à sa valeur nominale et vous êtes remboursé à sa valeur nominale à l\'échéance.',
  },
  {
    question: 'Qu\'est-ce qu\'une Obligation du Trésor Assimilable (OTA) ?',
    answer: 'Les OTA sont des titres de dette à moyen ou long terme (généralement 2 ans et plus). Contrairement aux BTA, elles versent un coupon (intérêt) périodique à un taux fixe, en plus du remboursement du principal à l\'échéance.',
  },
  {
    question: 'Qui peut acheter des titres publics congolais ?',
    answer: 'La souscription est ouverte à toute personne physique ou morale, résidente ou non-résidente. Cependant, les souscriptions doivent se faire obligatoirement par l\'intermédiaire d\'un Spécialiste en Valeurs du Trésor (SVT), qui sont les banques et établissements financiers agréés par le Ministère des Finances.',
  },
  {
    question: 'Comment puis-je souscrire à une émission ?',
    answer: 'Pour souscrire, vous devez contacter l\'un des SVT agréés listés sur notre site. Vous devrez y ouvrir un compte-titres et remplir un formulaire de soumission en indiquant le montant que vous souhaitez investir. Votre intermédiaire se chargera de transmettre votre offre au Trésor Public.',
  },
];

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const mockGlossaryTerms: GlossaryTerm[] = [
  { term: 'Action', definition: 'Une action est un titre de propriété négociable, représentant une partie du capital social d\'une société de capitaux (entreprise).' },
  { term: 'Actualisation', definition: 'Connu sous le nom « Discounting » en anglais, l\'actualisation est un processus consistant à déterminer la valeur actuelle d\'un paiement ou d\'un flux de paiements à recevoir ou à payer dans le futur. Il repose sur le principe temporel de l\'argent (la valeur d\'un F CFA aujourd\'hui sera différent de sa valeur demain). Ainsi, l\'actualisation est le principal facteur utilisé pour évaluer la valeur des flux de trésorerie futurs.' },
  { term: 'Adjudication', definition: 'L\'adjudication est une technique permettant l\'acquisition d\'un bien mobilier ou immobilier par un système d\'enchères. En finance, l\'adjudication est une technique d\'émissions de bons ou d\'obligations. L\'adjudication est ainsi régulièrement pratiquée par les Etats pour assurer le placement de leurs bons du Trésor et emprunts obligataires.' },
  { term: 'Agence de Notation', definition: 'Une agence de notation est une société spécialisée dans la notation et l\'évaluation de la capacité et la volonté d\'un emprunteur (Entreprise, Etat,) à faire face à ses obligations de remboursement du capital et de paiement des intérêts, pendant toute la durée de vie de ses titres. Une agence de notation classe le niveau de risque, relatif à chaque émission et à chaque émetteur, en attribuant des notes à court et à long terme.' },
  { term: 'Amortissement', definition: 'L\'amortissement est un terme comptable qui désigne le processus de répartition du coût d\'un actif sur une période donnée et selon un procédé donné.' },
  { term: 'Amortissement constant', definition: 'Un amortissement constant consiste à rembourser régulièrement une partie de l\'emprunt, exemple annuellement, au rythme de l\'émetteur. Dans ce cas, la dette contractée à l\'émission et le montant des intérêts diminuent progressivement. L\'amortissement ne doit pas être confondu avec l\'annuité (remboursement du capital + intérêt).' },
  { term: 'Amortissement d\'un emprunt', definition: 'L\'amortissement d\'un emprunt est le remboursement progressif d\'une dette sur une période de temps spécifique. Les paiements sont généralement dus de manière récurrente et périodique (par exemple, annuellement) et incluent les intérêts en plus du principal.' },
  { term: 'Amortissement in fine', definition: 'Un amortissement in fine se traduit par le remboursement du capital d\'un emprunt seulement sur sa dernière échéance.' },
  { term: 'Appel d\'offres', definition: 'Un appel d\'offres est un processus par lequel un vendeur potentiel demande à différents offreurs (acheteurs) de lui faire une proposition chiffrée en réponse à son besoin qui peut prendre la forme d\'un projet, d\'un produit ou d\'un service.' },
  { term: 'Arbitrage', definition: 'L\'arbitrage est l\'achat et la vente simultanés d\'un actif pour bénéficier d\'un écart de prix d\'un actif sur différents marchés. C\'est un commerce qui profite de l\'exploitation des différences de prix d\'instruments financiers identiques ou similaires sur différents marchés ou sous différentes formes. L\'arbitrage existe en raison des inefficiences du marché et l\'asymétrie d\'information.' },
  { term: 'Assimilation', definition: 'L\'assimilation est une technique consistant à émettre une série d\'emprunts dans le temps, qui auront progressivement les mêmes caractéristiques (même maturité, même taux de coupon, même échéancier, même droit de créance), ce qui autorise leur regroupement.' },
  { term: 'Bon du Trésor', definition: 'Un bon du Trésor est un titre de créance remboursable à court terme émis par le Trésor public (l\'Etat).' },
  { term: 'Code ISIN', definition: 'Le code ISIN (International Securities Identification Numbers) est un identifiant unique, propre à chaque titre financier (action, obligation, OPCVM…). Ce code permet à votre intermédiaire financier d\'identifier aisément l\'actif sur lequel vous souhaitez effectuer des transactions. Le code ISIN est délivré par la société EUROCLEAR qui est en France le dépositaire central des valeurs mobilières. Il a remplacé le code valeur SICOVAM et a été mis en place afin de normaliser la codification internationale des produits financiers.' },
  { term: 'Coefficient d\'actualisation', definition: 'Le coefficient d\'actualisation utilisé pour l\'actualisation et connu sous le nom de « Discount factor » est le facteur qui, multiplié à un flux ou paiement futur, permet de déterminer sa valeur à une date donnée. La formule mathématique du coefficient d\'actualisation est 1/(1+t)^n , sachant que t est le taux d\'actualisation et que n correspond à la période précise du flux à actualiser.' },
  { term: 'Coefficient de corrélation', definition: 'Le coefficient de corrélation définit le degré de dépendance entre deux variables. C\'est un nombre compris entre – 1 (évolution strictement inverse des variables) et + 1 (évolution strictement parallèle). Un coefficient de corrélation de 0 ou très proche de 0 se traduit par une absence de liens entre les variables.' },
  { term: 'Compte Titres', definition: 'C\'est un compte ouvert dans une banque, une société de gestion et d\'intermédiation (SGI) ou une société de bourse. Comme un compte chèque sur lequel sont inscrites les entrées et les sorties d\'argent, le compte titres sert à répertorier les titres (actions, obligations, parts etc.) détenus en portefeuille. Pour en ouvrir un, il suffit d\'en faire la demande auprès d\'un intermédiaire de marché agréé.' },
  { term: 'Conservation des titres', definition: 'La conservation des titres consiste à mettre en place des infrastructures qui garantissent dans un environnement sécurisé, le dépôt, la restitution et la conservation de la valeur des actifs déposés. La conservation des titres implique de recevoir les titres entrants, d\'exécuter les livraisons ou de traiter des opérations telles que les encaissements de coupons ou les remboursements d\'obligations.' },
  { term: 'Coupon', definition: 'Le coupon est une somme d\'argent, payée au porteur d\'une obligation, correspondant aux intérêts versés par l\'émetteur. C\'est l\'équivalent des dividendes pour une action.' },
  { term: 'Coupon couru', definition: 'Le coupon couru d\'une obligation correspond à la fraction d\'intérêt annuel écoulé. Il est coté séparément de l\'obligation.' },
  { term: 'Courbe de taux', definition: 'La courbe de taux est la représentation graphique de la fonction mathématique du taux d\'intérêt effectif à un instant donné d\'un zéro-coupon en fonction de sa maturité d\'une même classe d\'instruments. Les taux représentés sont généralement des taux actuariels ou des taux zéro coupon. Les investisseurs se servent de la courbe de taux comme d\'une référence du couple rendement/risque des différentes sortes de dettes par rapport aux taux de rendement sans risque attachés aux emprunts d\'Etat. La courbe de taux peut aussi servir d\'indicateur pour anticiper l\'évolution des taux d\'intérêt. La courbe de taux la plus fréquemment utilisée est la courbe de taux zéro coupon.' },
  { term: 'Cours boursier', definition: 'Le cours boursier correspond à la valeur d\'un titre qui est déterminée par la rencontre entre l\'offre et la demande sur un marché boursier à un instant donné.' },
  { term: 'Coût de la dette', definition: 'Le coût de la dette est le taux effectif qu\'un emprunteur paie sur ses emprunts, obligations et autres formes de dette en cours. La mesure donne une idée du taux global payé par l\'entreprise pour utiliser le financement par emprunt. Les entreprises les plus risquées ont généralement un coût de la dette plus élevé.' },
  { term: 'Couverture', definition: 'La couverture est une opération de marché visant à réduire ou annihiler le risque d\'une position prise, notamment celui provenant d\'une variation des cours d\'un actif.' },
  { term: 'Date d\'échéance', definition: 'La date d\'échéance d\'une dette se réfère à la date à laquelle est dû le paiement final de la dette d\'un emprunteur.' },
  { term: 'Date de règlement', definition: 'La date de règlement désigne chaque date convenue, comme telle entre les parties, à laquelle des paiements, des livraisons ou des transferts, doivent être effectués au titre d\'une opération considérée. La date de règlement des négociations boursières est standardisée sur les marchés organisés.' },
  { term: 'Défiscalisation', definition: 'La défiscalisation désigne une dépense, un revenu ou un investissement imposable pour lequel aucun impôt n\'est prélevé par l\'administration fiscale avec un objectif spécifique (tel que celui d\'encourager une activité donnée) pendant une période déterminée.' },
  { term: 'Dématérialisation', definition: 'La dématérialisation consiste à transformer des supports matériels en des supports électroniques afin d\'effectuer des opérations de traitement, d\'échange et de stockage d\'informations. Les informations contenues sur ces supports dématérialisés restent identiques à celles indiquées sur les supports matériels. En finance, les titres sont dématérialisés sur les marchés modernes, c\'est-à-dire que l\'investisseur n\'a plus les titres sous format papier.' },
  { term: 'Différé de remboursement', definition: 'Le différé de remboursement correspond, durant laquelle l\'emprunteur n\'a pas à rembourser de capital s\'il s\'agit d\'un différé partiel, et de capital et d\'intérêts, s\'il s\'agit d\'un différé total. Le différé de remboursement a donc pour effet de retarder le remboursement du capital (et parfois des intérêts).' },
  { term: 'Diversification d\'un portefeuille', definition: 'Est une stratégie qui consiste à investir dans différentes classes d\'actifs et dans des titres de différents émetteurs afin de réduire le risque de concentration des investissements. Cela permet une réduction du niveau de risque dans le cadre de la constitution d\'un portefeuille.' },
  { term: 'Duration', definition: 'La duration se définit comme étant l\'échéance moyenne pondérée de tous les flux de trésorerie actualisées (y compris le remboursement de capital) résultant d\'un investissement. Elle est exprimée en années.' },
  { term: 'Flux de trésorerie', definition: 'Un flux de trésorerie (Cash-Flow) correspond à la rentrée ou à la sortie d\'argent d\'une entreprise, d\'une institution ou d\'un individu. En finance, le terme est utilisé pour décrire la quantité de trésorerie générée ou consommée au cours d\'une période donnée.' },
  { term: 'Fongibilité', definition: 'La Fongibilité d\'un instrument est la capacité de substituer une unité de cet instrument financier à une autre unité du même instrument financier Elle qualifie le caractère interchangeable des actifs détenus. La fongibilité s\'applique autant à une monnaie (un billet de 1000 CFA pouvant être substitué sans perte de valeur à un autre billet de 1000 CFA) qu\'à des titres.' },
  { term: 'Gré à gré', definition: 'Le gré à gré qualifie une transaction conclue directement entre deux parties. Une opération de gré à gré s\'oppose à une transaction réalisée sur un marché organisé (exemple d\'un marché Boursier), où la transaction s\'effectue sur une plate-forme informatique avec une centralisation des ordres sur des produits standardisés. Le marché interbancaire et le marché des changes par exemple sont des marchés où les opérations sont traitées de gré à gré.' },
  { term: 'Inflation', definition: 'L\'inflation est la perte du pouvoir d\'achat de la monnaie qui se traduit par une augmentation générale et durable des prix. Elle doit être distinguée de l\'augmentation du coût de la vie. La perte de valeur des unités de monnaie est un phénomène qui frappe l\'économie nationale dans son ensemble, sans discrimination entre les catégories d\'agents. Il existe des causes multiples expliquant l\'inflation. Il peut s\'agir d\'une inflation générée par la demande dans laquelle les prix augmentent en raison d\'une croissance trop rapide de la demande ou d\'une inflation par l\'offre due à la hausse des coûts de production, souvent liée à l\'augmentation des coûts de production ou des matières premières. Pour évaluer le taux d\'inflation, on utilise l\'indice des prix à la consommation (IPC). Cette mesure n\'est pas complète, le phénomène inflationniste couvrant un champ plus large que celui de la consommation des ménages.' },
  { term: 'Intérêt', definition: 'Les intérêts constituent une forme de revenu de la propriété que reçoivent les propriétaires des actifs financiers suivants : dépôts, titres (autres que les actions), crédits, autres comptes à recevoir. Les intérêts versés par les ménages sont les suivants : - Les intérêts sur crédits à court terme (crédits consommation) ; - Les intérêts sur crédits à long terme (crédits logements). Les intérêts reçus par les ménages sont les suivants : - Les intérêts sur placements à vue ; - Les intérêts sur obligations' },
  { term: 'Intérêts précomptés', definition: 'Les intérêts sont dits précomptés quand ils sont calculés et déduits dès la date valeur de la transaction.' },
  { term: 'Liquidité', definition: 'C\'est la possibilité d\'acheter ou de vendre un titre facilement. Plus le titre public fait l\'objet d\'échanges, plus il est liquide. Pour un investisseur, conserver des liquidités revient à garder de l\'argent disponible de côté.' },
  { term: 'Liquidité d\'un marché', definition: 'La liquidité d\'un marché correspond à la possibilité pour un investisseur d\'effectuer une transaction au prix affiché et pour un volume important sans affecter le cours de l\'actif. Elle est d\'autant plus forte que le nombre d\'actifs admis sur le marché est important et que la fréquence des transactions est élevée. A contrario, un marché peu liquide subira une décote car le risque pris par l\'investisseur est plus important.' },
  { term: 'Maturité', definition: 'La maturité se présente comme la durée qui s\'écoule entre la date de valeur d\'un emprunt ou d\'un placement et la date à laquelle il doit être remboursé (la date d\'échéance). Elle peut être exprimée en jours, mois ou année. La maturité est aussi l\'échéance à laquelle l\'investisseur récupère son principal.' },
  { term: 'Notation financière', definition: 'La notation financière ou le rating est une technique permettant de mesurer la solvabilité et la volonté d\'un emprunteur à faire face à ses obligations à court et/ou long terme. Elle est souvent établie par une agence de notation agréée par un régulateur même si tout créancier peut effectuer sa propre appréciation.' },
  { term: 'Obligation', definition: 'Une obligation est un prêt consenti à moyen ou long terme à une entreprise ou une institution publique (collectivité ou Etat). En échange de ce prêt, le porteur d\'une obligation touche une somme versée régulièrement, le coupon, selon des conditions fixées dans le contrat d\'émission.' },
  { term: 'Obligation du Trésor', definition: 'Une obligation du Trésor est un titre de créance remboursable à moyen et long terme émis par le Trésor public (l\'Etat).' },
  { term: 'Pension livrée', definition: 'Un contrat de pension livrée, ou repo en anglais, est un type d\'opération à court terme utilisé sur les marchés monétaires. Le vendeur d\'un titre s\'engage à le racheter à un prix et à un moment déterminé. Le vendeur paie un taux d\'intérêt, appelé taux de prise en pension, lors du rachat des titres. Pour l\'emprunteur d\'argent, il s\'agit d\'une opération de financement qu\'il reçoit de sa contrepartie contre la mise à disposition d\'un actif en garanti.' },
  { term: 'Remboursement in fine', definition: 'Le remboursement in fine implique le remboursement de la totalité du capital d\'un emprunt seulement au terme de sa durée de vie c\'est-à-dire que le capital est remboursé en une seule fois.' },
  { term: 'Remboursement par amortissement constant', definition: 'Le remboursement par amortissement constant est un remboursement dans lequel l\'amortissement du capital est constant sur chaque période de remboursement. Le remboursement du capital est accompagné du paiement d\'intérêt équivalent calculé sur le capital restant dû.' },
  { term: 'Remboursement par annuités constantes', definition: 'Le remboursement par annuités constantes consiste pour un émetteur à payer aux détenteurs d\'obligations une somme fixe sur chaque période de remboursement. Ce montant fixe est constitué de l\'amortissement du capital et l\'intérêt équivalent.' },
  { term: 'Risque de refinancement', definition: 'Le risque de refinancement fait référence à la possibilité pour un emprunteur de ne pas pouvoir remplacer un prêt existant par un nouveau à un moment critique. Le degré de risque de refinancement est fortement lié à la cote de crédit de l\'emprunteur, mais des facteurs externes tels que les taux d\'intérêt et la situation générale du marché du crédit jouent également un rôle important.' },
  { term: 'Valeur actuelle (VA)', definition: 'C\'est la valeur à date d\'un paiement ou d\'un flux de paiements futur compte tenu d\'un taux de rendement spécifié. Les flux de trésorerie futurs sont actualisés au taux d\'actualisation, et plus le taux d\'actualisation est élevé, plus la valeur actualisée des flux de trésorerie futurs est faible. Alternativement, la VA est le montant qui doit être investi aujourd\'hui afin d\'obtenir une valeur à une date future donnée.' },
  { term: 'Zéro coupon', definition: 'Un titre zéro coupon est un instrument pour lequel l\'investisseur ne reçoit qu\'un seul flux de trésorerie à échéance qui représente à la fois l\'intérêt capitalisé et le remboursement du capital.' }
];

export interface SVT {
  id: number;
  pays: string;
  nom: string;
  sigle: string;
  pays_residence: string;
  address: string; // Add the address property here
}

export const svtList: SVT[] = [
  { id: 1, pays: 'Congo', nom: 'BSCA Bank Congo', sigle: 'BSCA', pays_residence: 'Congo', address: 'BP 199 Brazzaville (Congo)' },
  { id: 2, pays: 'Congo', nom: 'Crédit du Congo', sigle: 'CDC', pays_residence: 'Congo',  address: 'BP 2470 Brazzaville (Congo)' },
  { id: 3, pays: 'Congo', nom: 'Eco Bank - Congo', sigle: 'ECOBANK', pays_residence: 'Congo', address: 'BP 2485 Brazzaville (Congo)' },
  { id: 4, pays: 'Congo', nom: 'Union Bank of Africa (UBA Congo)', sigle: 'UBA', pays_residence: 'Congo', address: 'BP 13534 Brazzaville (Congo)' },
  { id: 5, pays: 'Congo', nom: 'BGFI Bank - Congo', sigle: 'BGFIBANK', pays_residence: 'Congo', address: 'BP 749 Malabo (Guinée Equatoriale)' },
  { id: 6, pays: 'Cameroun', nom: 'Afriland First Bank', sigle: 'AFB', pays_residence: 'Cameroun', address: 'BP 11834 Yaoundé (Cameroun)' },
  { id: 7, pays: 'Cameroun', nom: 'Société Commerciale de Banque au Cameroun', sigle: 'SCBC', pays_residence: 'Cameroun', address: 'BP 11834 Yaoundé (Cameroun)' },
  { id: 8, pays: 'Gabon', nom: 'BGFI Bank - Gabon', sigle: 'BGFIBANK', pays_residence: 'Gabon', address: 'BP 11834 Yaoundé (Cameroun)' },
  { id: 9, pays: 'Gabon', nom: 'Union Gabonaise de Banque', sigle: 'UGB', pays_residence: 'Gabon', address: 'BP 11834 Yaoundé (Cameroun)' },
  { id: 10, pays: 'Tchad', nom: 'Orabank - Tchad', sigle: 'ORABANK', pays_residence: 'Tchad', address: 'BP 11834 Yaoundé (Cameroun)' },
  { id: 11, pays: 'Guinée Equatoriale', nom: 'BANGE', sigle: 'BANGE', pays_residence: 'Guinée Equatoriale', address: 'BP 11834 Yaoundé (Cameroun)' },
  // Ajoutez d'autres SVT pour tester la pagination et les filtres
  { id: 12, pays: 'Congo', nom: 'Banque Postale du Congo', sigle: 'BPC', pays_residence: 'Congo', address: 'BP 2470 Brazzaville (Congo)' },
  { id: 13, pays: 'Cameroun', nom: 'CCA Bank', sigle: 'CCA', pays_residence: 'Cameroun', address: 'BP 11834 Yaoundé (Cameroun)' },
];

export interface EncoursLigne {
  codeISIN: string;
  echeance: string;
  encours: number; // En millions de FCFA
}

export const mockEncoursBTA: EncoursLigne[] = [
  { codeISIN: 'CG1200001689', echeance: '2026-03-12', encours: 5000 },
  { codeISIN: 'CG1200001655', echeance: '2026-02-19', encours: 4243 },
  { codeISIN: 'CG1200001531', echeance: '2025-10-16', encours: 34405 },
];

export const mockEncoursOTA: EncoursLigne[] = [
    { codeISIN: 'CG2A00000551', echeance: '2027-03-10', encours: 15000 },
    { codeISIN: 'CG3A00000552', echeance: '2027-11-15', encours: 20000 },
    { codeISIN: 'CG3A00000672', echeance: '2028-09-15', encours: 10000 },
];

// Structure des lignes du calendrier indicatif

export interface IndicatifLigne {
  mois: string;
  instrument: string;
  echeance: string;
  dateAnnonce: string;
  dateAdjudication: string;
  dateValeur: string;
  dateReglement: string;
  montant?: string; // Garder en string pour gérer les "25000 - 30000"
}

export const mockCalendrierIndicatif: IndicatifLigne[] = [
  { mois: 'JANVIER', instrument: 'BTA', echeance: '13 SEMAINES', dateAnnonce: '27/12/2022', dateAdjudication: '03/01/2023', dateValeur: '05/01/2023', dateReglement: '06/04/2023', montant: '5 000' },
  { mois: 'JANVIER', instrument: 'SYNDICATION DOMESTIQUE', echeance: '5 ANS', dateAnnonce: '10/01/2023', dateAdjudication: '17/01/2023', dateValeur: '20/01/2023', dateReglement: '13/07/2023', montant: '10000 - 20000' },
  { mois: 'FEVRIER', instrument: 'BTA', echeance: '52 SEMAINES', dateAnnonce: '26/01/2023', dateAdjudication: '01/02/2023', dateValeur: '03/02/2023', dateReglement: '01/03/2024', montant: '10 000' },
  // ... Ajoutez les autres lignes de votre PDF ...
];

//

export interface AdjudicationHistory {
  isin: string;
  history: {
    date: string;
    type: string;
    volumeEmis: number; // En millions FCFA
    tauxMoyen: string;
  }[];
}

export const mockAdjudicationHistory: AdjudicationHistory[] = [
  {
    isin: 'CG1200001531', // L'ISIN du titre dont on veut montrer l'historique
    history: [
      { date: '2025-04-15', type: 'Adjudication', volumeEmis: 34405, tauxMoyen: '6.73%' },
      { date: '2025-03-18', type: 'Adjudication', volumeEmis: 25000, tauxMoyen: '6.70%' },
      { date: '2025-02-11', type: 'Adjudication', volumeEmis: 28000, tauxMoyen: '6.65%' },
    ]
  },
  // On peut ajouter l'historique pour d'autres ISIN ici
];