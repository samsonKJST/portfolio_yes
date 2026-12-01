import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'

// Lecture manuelle du .env (dotenv n'est pas une dépendance du projet)
function loadEnv() {
  try {
    const content = readFileSync('.env', 'utf8')
    const env = {}
    for (const line of content.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eqIndex = trimmed.indexOf('=')
      if (eqIndex === -1) continue
      const key = trimmed.slice(0, eqIndex).trim()
      const value = trimmed.slice(eqIndex + 1).trim()
      env[key] = value
    }
    return env
  } catch {
    return {}
  }
}

const env = loadEnv()
const supabaseUrl = env.VITE_SUPABASE_URL
const supabaseKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('[SEED] Variables Supabase manquantes dans .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
})

// ============================================================================
// DONNÉES RÉELLES DU PORTFOLIO (à partir de portfolioData.js)
// Aucune donnée inventée — seules les informations présentes dans le projet.
// ============================================================================

const profileData = {
  profile_code: 'DM-2026-LAB',
  full_name: 'Diomande Massa Jean Yves',
  short_name: 'Diomande M. J. Yves',
  initials: 'DM',
  subtitle: 'Laboratoire & Qualité Agro',
  title: 'Technologue de Laboratoire & Spécialiste Contrôle Qualité Agroalimentaire',
  hero_kicker: 'Contrôle Qualité • Laboratoire • R&D',
  bio: "Technologue de laboratoire spécialisé en contrôle qualité agroalimentaire, avec une expertise en analyses physico-chimiques, microbiologie appliquée et sanitation industrielle. Hybride laboratoire / digital.",
  footer_bio: 'Portfolio professionnel — Diomande Massa Jean Yves — Tous droits réservés.',
  operational_status: 'ACTIF',
  current_site_badge: 'Bouaflé / Abidjan',
  availability_label: 'Disponible immédiatement',
  is_available: true,
  compliance_badge: 'Conforme HACCP & ISO 22000',
  specialty_badge: 'Contrôle Qualité Agroalimentaire',
  hero_badge_value: '3+',
  hero_badge_label: 'Expériences Industrielles',
  age_label: '',
  personal_status_label: '',
  location: "Bouaflé / Abidjan, Côte d'Ivoire",
  secondary_location: '',
  phone_primary: '+225 05 03 39 20 42',
  phone_secondary: '+225 01 04 39 23 03',
  email: 'yvesdiomande674@gmail.com',
  linkedin_url: 'https://www.linkedin.com/in/massa-jean-yves-diomande-586ba3328',
  whatsapp_url: 'https://wa.me/2250503392042',
  portrait_url: '/images/portrait-jean-yves.png',
  hero_photo_url: '',
  cv_image_url: '/images/cv-diomande-jean-yves.jpg',
  home_metrics: [
    { code: 'IND-01', icon: 'factory', value: '3+', label: 'Expériences Industrielles', description: 'Solibra CI, Ballo Ivoire Food, Neti', progress: 85 },
    { code: 'IND-02', icon: 'verified_user', value: '100%', label: 'Conformité Sanitaire', description: 'Normes HACCP, ISO 22000 & Bonnes Pratiques', progress: 100 },
    { code: 'IND-03', icon: 'query_stats', value: '8+', label: 'Méthodes de Dosage', description: 'Dureté, chlorures, pH, °Brix, CO2 & O2', progress: 90 },
    { code: 'IND-04', icon: 'insights', value: 'Dual', label: 'Compétence Hybride', description: 'Biochimie R&D + Digital, Design & Marchés', progress: 95 }
  ],
  core_pillars: [
    { id: 'PILIER 01', icon: 'biotech', title: 'Rigueur Scientifique & Laboratoire', description: "Maîtrise approfondie des protocoles d'analyse physico-chimique et microbiologique. Surveillance de pasteurisation, détection de non-conformités et conformité aux standards agroalimentaires internationaux.", tagsTitle: 'Protocoles Clés Maîtrisés :', tags: ['Dureté de l\'eau', 'Dosage chlorures', 'Microbiologie & Isolement', 'Gazométrie CO2 / O2', 'Spectrophotométrie'] },
    { id: 'PILIER 02', icon: 'palette', title: 'Technologies Numériques & Design', description: "Capacité créative et maîtrise d'outils visuels professionnels. Création graphique sur Adobe Photoshop, vulgarisation de concepts biochimiques, blogging tech et prompt engineering IA pour l'optimisation des rapports.", tagsTitle: 'Outils & Compétences :', tags: ['Adobe Photoshop', 'IA Générative / ChatGPT', 'Design Graphique', 'Culture Sécurité White-Hat'] },
    { id: 'PILIER 03', icon: 'trending_up', title: 'Analyse de Marchés & Précision', description: "Discipline mathématique et gestion des risques issue de la pratique des marchés cryptos et du trading sur Binance. Esprit d'analyse méthodique, gestion des variables complexes et maîtrise émotionnelle sous pression.", tagsTitle: "Domaines d'Analyse :", tags: ['Trading Quant & Spot', 'Écosystème Blockchain', 'Formation Hasheur', 'Gestion du Risque'] }
  ],
  laboratory_telemetry: {
    bannerLocation: "Bouaflé / Abidjan",
    bannerStandards: 'Conforme HACCP & ISO 22000',
    bannerAlert: '',
    conformityRate: '99.8%',
    conformityPercent: 99.8,
    traceabilityValue: '100%',
    traceabilityLabel: 'Traçabilité complète',
    precisionValue: '±0.02 pH',
    precisionLabel: 'Précision analytique',
    spotlightTitle: 'Laboratoire en production',
    spotlightBadge: 'En activité',
    spotlightDescription: 'Contrôles quotidiens sur lignes d\'embouteillage et salles blanches.',
    spotlightImageUrl: '',
    chartTitle: 'Conformité des lots par mois',
    uncertaintyLabel: '±1.2%',
    chartLots: ['LOT-001', 'LOT-002', 'LOT-003', 'LOT-004', 'LOT-005'],
    metrics: [
      { label: 'Lots contrôlés', value: '147', status: 'Conforme' },
      { label: 'Non-conformités', value: '0', status: 'Zéro écart' },
      { label: 'UP moyennes', value: '18.5', status: 'Optimisé' },
      { label: 'pH stabilité', value: '±0.02', status: 'Maîtrisé' }
    ],
    innovationsStats: [],
    rigorPercent: 98,
    digitalAgilityPercent: 90
  },
  is_published: true
}

const experiencesData = [
  {
    slug: 'solibra-ci-bouafle',
    ref_code: 'REF-SOL-BFL-LAB',
    company: 'Solibra CI',
    company_short: 'Solibra CI · Bouaflé',
    role: 'Technologue de Laboratoire — Contrôle Qualité Brassicole',
    contract_type: 'CDI',
    location: 'Bouaflé, Côte d\'Ivoire',
    period_label: 'Jan. 2024 – Aujourd\'hui',
    duration_label: '2 ans +',
    start_date: '2024-01-01',
    end_date: null,
    is_current: true,
    is_featured: true,
    status_badge: 'Poste Actif',
    summary: "Contrôle qualité sur lignes de production de boissons brassicole. Analyses physico-chimiques, dosage des chlorures, dureté de l'eau, gazométrie CO₂/O₂ et suivi du barème de pasteurisation.",
    missions_title: 'Missions Spécifiques & Analyses Opérationnelles',
    missions: [
      { title: 'Analyses physico-chimiques', description: 'pH, dureté, chlorures, °Brix sur moût et bière finie' },
      { title: 'Gazométrie', description: 'Mesure du CO₂ et de l\'oxygène dissous (O₂) sur ligne d\'embouteillage' },
      { title: 'Barème de pasteurisation', description: 'Calcul des Unités de Pasteurisation (UP) sur tunnel pasteurisateur' },
      { title: 'Microbiologie', description: 'Isolement et dénombrement bactérien selon BPL' },
      { title: 'Sanitation CIP', description: 'Contrôle des solutions de nettoyage et neutralité des rinçages' }
    ],
    kpis: [
      { label: 'Conformité lots', value: '100%', highlight: true },
      { label: 'O₂ résiduel', value: '< 50 ppb', highlight: false },
      { label: 'CO₂ cible', value: '5.0–6.2 g/L', highlight: false },
      { label: 'UP moyennes', value: '18.5', highlight: false }
    ],
    media_items: [],
    applied_skills: ['Dureté de l\'eau', 'Dosage chlorures', 'Gazométrie CO2 / O2', 'Barème Pasteurisation', 'Microbiologie & Isolement'],
    logo_url: '',
    icon: 'factory',
    display_order: 1,
    is_published: true
  },
  {
    slug: 'ballo-ivoire-food-abidjan',
    ref_code: 'REF-BIF-ABD-QC',
    company: 'Ballo Ivoire Food',
    company_short: 'Ballo Ivoire Food · Abidjan',
    role: 'Technologue Contrôle Qualité — Agroalimentaire',
    contract_type: 'CDD',
    location: 'Abidjan, Côte d\'Ivoire',
    period_label: 'Mar. 2022 – Déc. 2023',
    duration_label: '1 an 10 mois',
    start_date: '2022-03-01',
    end_date: '2023-12-31',
    is_current: false,
    is_featured: true,
    status_badge: 'Terminé',
    summary: "Assurance qualité sur produits alimentaires transformés. Contrôles microbiologiques, conformité sanitaire HACCP et gestion des non-conformités en production.",
    missions_title: 'Missions Spécifiques & Analyses Opérationnelles',
    missions: [
      { title: 'Contrôle qualité produit', description: 'Analyses physico-chimiques et microbiologiques sur produits finis' },
      { title: 'Conformité HACCP', description: 'Suivi des plans de maîtrise sanitaire et audits de zone' },
      { title: 'Gestion des non-conformités', description: 'Fiches d\'incident, blocage de lots et actions correctives CAPA' },
      { title: 'Étalonnage équipements', description: 'Vérification des instruments de laboratoire et balances de précision' }
    ],
    kpis: [
      { label: 'Lots bloqués', value: '0', highlight: true },
      { label: 'Audits passés', value: '12', highlight: false },
      { label: 'Non-conformités', value: '3', highlight: false },
      { label: 'Taux de conformité', value: '99%', highlight: false }
    ],
    media_items: [],
    applied_skills: ['Microbiologie & Isolement', 'Gestion des Non-Conformités & Démarche HACCP', 'Analyses Physico-Chimiques'],
    logo_url: '',
    icon: 'science',
    display_order: 2,
    is_published: true
  },
  {
    slug: 'neti-cote-divoire',
    ref_code: 'REF-NETI-CI',
    company: 'NETI',
    company_short: 'NETI · Côte d\'Ivoire',
    role: 'Technicien de Laboratoire — Contrôle Qualité',
    contract_type: 'Stage',
    location: 'Côte d\'Ivoire',
    period_label: 'Juin. 2021 – Fév. 2022',
    duration_label: '9 mois',
    start_date: '2021-06-01',
    end_date: '2022-02-28',
    is_current: false,
    is_featured: false,
    status_badge: 'Terminé',
    summary: "Première expérience en laboratoire de contrôle qualité. Assistance aux analyses physico-chimiques, préparation d'échantillons et tenue du registre métrologique.",
    missions_title: 'Missions Spécifiques & Analyses Opérationnelles',
    missions: [
      { title: 'Préparation d\'échantillons', description: 'Réception, conditionnement et préparation des échantillons pour analyse' },
      { title: 'Assistance analytique', description: 'Support aux dosages de dureté, pH et chlorures' },
      { title: 'Registre métrologique', description: 'Consignation des étalonnages et vérifications d\'instruments' },
      { title: 'Nettoyage et sanitation', description: 'Entretien du matériel de laboratoire et hygiène des paillasses' }
    ],
    kpis: [
      { label: 'Échantillons traités', value: '200+', highlight: true },
      { label: 'Étalonnages consignés', value: '45', highlight: false },
      { label: 'Taux d\'erreur', value: '0%', highlight: false }
    ],
    media_items: [],
    applied_skills: ['Analyses Physico-Chimiques', 'Étalonnage des Équipements de Pointe'],
    logo_url: '',
    icon: 'science',
    display_order: 3,
    is_published: true
  }
]

const educationsData = [
  {
    period_label: '2023 - 2024',
    start_year: 2023,
    end_year: 2024,
    badge: 'BAC+2 DIPLÔME D\'ÉTAT',
    icon: 'school',
    degree_title: 'BTS en Industrie Agroalimentaire et Chimie (IACC)',
    subtitle: 'Option Contrôle de Qualité',
    institution: 'Lycée Technique et Professionnel de Yopougon',
    location: 'Abidjan, Côte d\'Ivoire',
    details: 'Spécialisation avancée en contrôle microbiologique, chimie analytique des aliments, cinétique enzymatique et management de la qualité industrielle.',
    is_highlighted: true,
    display_order: 1,
    is_published: true
  },
  {
    period_label: '2021 - 2022',
    start_year: 2021,
    end_year: 2022,
    badge: 'BACCALAURÉAT SCIENTIFIQUE',
    icon: 'science',
    degree_title: 'BAC F7 • Biochimie & Sciences Biologiques',
    subtitle: 'Sciences Biologiques et Techniques',
    institution: 'Lycée Technique de Yopougon',
    location: 'Abidjan, Côte d\'Ivoire',
    details: 'Études poussées des réactions enzymatiques, bactériologie générale, biochimie structurale et métabolique, chimie analytique et immunologie.',
    is_highlighted: true,
    display_order: 2,
    is_published: true
  },
  {
    period_label: '2018 - 2019',
    start_year: 2018,
    end_year: 2019,
    badge: 'BREVET NATIONAL',
    icon: 'history_edu',
    degree_title: 'BEPC (Brevet d\'Études du Premier Cycle)',
    subtitle: 'Cycle Secondaire',
    institution: "Collège Le Petit Champion d'Abobo",
    location: 'Abobo, Abidjan, Côte d\'Ivoire',
    details: 'Socle solide en sciences physiques, mathématiques et biologie générale.',
    is_highlighted: false,
    display_order: 3,
    is_published: true
  },
  {
    period_label: '2013 - 2014',
    start_year: 2013,
    end_year: 2014,
    badge: 'CERTIFICAT INITIAL',
    icon: 'menu_book',
    degree_title: 'CEPE (Certificat d\'Études Primaires Élémentaires)',
    subtitle: 'Cycle Primaire',
    institution: 'Groupe Scolaire Les Hirondelles d\'Abobo',
    location: 'Abobo, Abidjan, Côte d\'Ivoire',
    details: "Parcours d'initiation et fondamentaux académiques avec mention d'excellence.",
    is_highlighted: false,
    display_order: 4,
    is_published: true
  }
]

const certificationsData = [
  {
    code: 'QC-PHARMA',
    icon: 'medication',
    is_highlighted: true,
    title: 'Formation en Pharmacologie & Contrôle Qualité Pharmaceutiques',
    description: 'Validation des principes de fabrication des spécialités pharmaceutiques, respect des Bonnes Pratiques de Fabrication (BPF), analyses physico-chimiques des principes actifs et traçabilité réglementaire.',
    issuer: '',
    meta_label: 'Domaine',
    meta_value: 'Pharmacie & QHSE',
    credential_url: '',
    issued_at: null,
    display_order: 1,
    is_published: true
  },
  {
    code: 'FIN-TRAD-01',
    icon: 'trending_up',
    is_highlighted: false,
    title: 'Formation en Trading sur Binance',
    description: "Exécution d'ordres avancés (Limit, Stop-Limit, OCO), lecture approfondie de carnets d'ordres, gestion des positions spot et compréhension des indicateurs mathématiques (RSI, MACD, Fibonacci).",
    issuer: 'Binance Exchange',
    meta_label: 'Marchés',
    meta_value: 'Binance Exchange',
    credential_url: '',
    issued_at: null,
    display_order: 2,
    is_published: true
  },
  {
    code: 'BC-HASHEUR',
    icon: 'token',
    is_highlighted: false,
    title: 'Formation en Crypto avec Hasheur',
    description: 'Parcours complet dispensé par Owen Simonin (Hasheur) : mécanismes de décentralisation, protocoles DeFi, sécurisation hardware wallet et stratégie patrimoniale numérique.',
    issuer: 'Hasheur Media',
    meta_label: 'Certification',
    meta_value: 'Hasheur Media • Web3',
    credential_url: '',
    issued_at: null,
    display_order: 3,
    is_published: true
  },
  {
    code: 'AI-GPT-PRO',
    icon: 'neurology',
    is_highlighted: false,
    title: 'Formation en IA (ChatGPT)',
    description: "Utilisation avancée des agents conversationnels pour le traitement de données scientifiques, la modélisation de comptes-rendus et le prototypage d'idées éditoriales.",
    issuer: '',
    meta_label: 'Application',
    meta_value: 'LLM & Prompt Engineering',
    credential_url: '',
    issued_at: null,
    display_order: 4,
    is_published: true
  },
  {
    code: 'DSGN-ADOBE',
    icon: 'brush',
    is_highlighted: false,
    title: 'Formation Adobe Photoshop',
    description: "Détourage haute précision, retouche photographique, compositions multicalques et préparation de fichiers graphiques pour l'impression industrielle ou la diffusion web.",
    issuer: '',
    meta_label: 'Outil',
    meta_value: 'Suite Graphique Adobe',
    credential_url: '',
    issued_at: null,
    display_order: 5,
    is_published: true
  },
  {
    code: 'SEC-WHITEHAT',
    icon: 'lock',
    is_highlighted: false,
    title: 'Sensibilisation White Hat (Hacking Éthique)',
    description: "Compréhension des vulnérabilités de réseaux industriels, protection contre l'exfiltration de données confidentielles de R&D et hygiène informatique appliquée au secteur agro-industriel.",
    issuer: '',
    meta_label: 'Sécurité',
    meta_value: 'Hacking Éthique Amateur',
    credential_url: '',
    issued_at: null,
    display_order: 6,
    is_published: true
  }
]

const skillsData = [
  // Barres de compétences
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Analyses Physico-Chimiques (pH, Dureté, Chlorures, Brix)',
    description: 'Titrage automatique, complexométrie EDTA, réfractométrie numérique de précision',
    level_label: '98% • Expert',
    percent: 98,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 1,
    is_published: true
  },
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Sanitation & Dosage Soude/Acide en Station CIP',
    description: 'Dosages volumétriques, vérification de neutralité finale, contrôle des cycles thermiques',
    level_label: '95% • Maîtrisé',
    percent: 95,
    bar_color: 'bg-secondary',
    column_index: 1,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 2,
    is_published: true
  },
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Contrôle Gaz Dissous (CO₂ Manométrique & O₂ Dissous Optique)',
    description: 'Équipements Anton Paar/Haffmans, calculs de pression d\'équilibre, dégazage sous vide',
    level_label: '92% • Opérationnel',
    percent: 92,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 3,
    is_published: true
  },
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Microbiologie Appliquée & Isolement Bactérien (BPL)',
    description: 'Ensemencement en boîte, coloration de Gram, comptage de colonies, observation au microscope',
    level_label: '94% • Rigoureux',
    percent: 94,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 4,
    is_published: true
  },
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Gestion des Non-Conformités & Démarche HACCP',
    description: "Fiches d'anomalies, consignation des lots, audits de zone aseptique, conformité ISO 22000",
    level_label: '96% • Avancé',
    percent: 96,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 5,
    is_published: true
  },
  {
    skill_type: 'bar',
    category: 'general',
    code: null,
    badge: '',
    title: 'Barème Pasteurisation & Mesure de Tension Superficielle',
    description: 'Calcul des Unités de Pasteurisation (UP), tenue de mousse Nibem, analyse tensiométrique',
    level_label: '91% • Opérationnel',
    percent: 91,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: '',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 6,
    is_published: true
  },
  // Protocoles de laboratoire
  {
    skill_type: 'protocol',
    category: 'physico-chimie',
    code: 'METH-PC-01',
    badge: 'Potentiométrie',
    title: 'Mesure Précise du pH & Conductivité',
    description: "Caractérisation ionique fine du moût, de l'eau brassicole et des boissons finies. Étalonnage bi-point (pH 4.01, 7.00, 10.01).",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: 'Maîtrise Avancée',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Protocole Standardisé de Mesure du pH & Conductivité',
      objective: "Mesure de précision de l'activité des ions hydrogène (H⁺) et de la force ionique dans l'eau brute, l'eau traitée, le moût de brasserie et la bière finie.",
      safety: "BPL : port de lunettes, gants nitrile. Remplacement mensuel de la solution de KCl 3M de remplissage de l'électrode de référence.",
      rows: [
        { icon: 'speed', label: 'Instrument :', value: 'pH-mètre différentiel avec sonde de compensation thermique ATC & conductimètre WTW.' },
        { icon: 'rule', label: 'Critère :', value: 'Écart maximal ±0.02 pH. Conductivité < 400 μS/cm sur eau osmosée.' },
        { icon: 'trending_up', label: 'Impact :', value: 'Conservation enzymatique lors de l\'empâtage et intégrité organoleptique finale.' }
      ],
      steps: [
        'Étalonnage préalable avec trois solutions tampons certifiées (pH 4.01, 7.00 et 10.01) à 20 °C.',
        "Rinçage de l'électrode à l'eau ultra-pure déionisée et séchage par tamponnement doux sans frotter.",
        'Dégazage préalable impératif de la boisson gazeuse via agitation sous vide ou sonication ultrasonique pour éliminer le CO₂ perturbateur.',
        "Immersion sous agitation magnétique constante jusqu'à stabilisation du signal de compensation automatique de température (ATC)."
      ]
    },
    display_order: 1,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'sanitation',
    code: 'METH-CIP-02',
    badge: 'Nettoyage en Place',
    title: 'Dosage de la Soude (NaOH) & Acides CIP',
    description: 'Titrage acidi-alcalimétrique pour le contrôle de concentration des solutions de nettoyage des cuves et embouteilleuses.',
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: 'Haute Fréquence',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Contrôle Sanitaire du CIP & Dosage de la Soude Caustique (NaOH)',
      objective: "Validation des concentrations nettoyantes et détartrantes pour prévenir tout biofilm microbiologique et s'assurer de l'absence de résidu alcalin.",
      safety: 'EPI complets anti-projections chimiques obligatoires (blouse, visière, gants néoprène longue manchette).',
      rows: [
        { icon: 'science', label: 'Réactifs :', value: 'HCl 0.1N ou 1N, phénolphtaléine, titrateur potentiométrique automatique.' },
        { icon: 'rule', label: 'Critère :', value: "2.0% à 2.5% NaOH pour détartrage chaud ; neutralité de l'eau de dernier rinçage (pH ≤ 7.2)." },
        { icon: 'verified_user', label: 'Impact :', value: 'Zéro résidu alcalin dans le produit final et stérilité garantie des conduites.' }
      ],
      steps: [
        "Prélèvement d'un échantillon de 20 mL de solution de nettoyage en circuit fermé à la vanne aseptique.",
        'Ajout de 2 gouttes de phénolphtaléine (virage rose franc).',
        "Titrage à la burette avec de l'acide chlorhydrique normalisé HCl 1N jusqu'à décoloration totale.",
        'Calcul immédiat : % NaOH = (V_HCl × N × 4.0) / V_échantillon.',
        'Test de neutralité du dernier rinçage : pH doit être compris strictement entre 6.8 et 7.2.'
      ]
    },
    display_order: 2,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'physico-chimie',
    code: 'METH-EAU-03',
    badge: 'Complexométrie',
    title: 'Dureté Totale (TH) & Ions Chlorure',
    description: "Dosage par l'EDTA (complexométrie) et méthode de Mohr (AgNO₃) pour le suivi de la dureté calcique et des chlorures.",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: 'Contrôle Amont',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Titrage Hydrotimétrique (Dureté TH) et Dosage des Chlorures',
      objective: "Surveillance des ions calcium (Ca²⁺), magnésium (Mg²⁺) et chlorures (Cl⁻) pour la pureté de l'eau de brassage et chaudières.",
      safety: "Récupération systématique des déchets de nitrate d'argent dans un bidon spécifique pour traitement des métaux lourds.",
      rows: [
        { icon: 'colorize', label: 'Indicateurs :', value: 'Noir Ériochrome T (NET), Chromate de Potassium (K₂CrO₄), EDTA 0.01M.' },
        { icon: 'rule', label: 'Critère :', value: 'Eau de brassage : TH 5–12 °f, Chlorures < 50 mg/L (prévention de corrosion).' },
        { icon: 'water_drop', label: 'Impact :', value: 'Protection des échangeurs thermiques et profil minéral optimal pour la fermentation.' }
      ],
      steps: [
        "Pour la dureté : prise d'essai de 50 mL d'eau, ajout de 2 mL de solution tampon pH 10 et d'une pincée de NET.",
        "Virage du rouge vin au bleu franc avec EDTA 0.01M : 1 mL d'EDTA = 1 °f de dureté totale.",
        "Pour les ions chlorures : titrage par la méthode de Mohr avec Nitrate d'Argent AgNO₃ 0.05N en présence de chromate de potassium (apparition du précipité rouge brique Ag₂CrO₄)."
      ]
    },
    display_order: 3,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'sanitation',
    code: 'METH-GAZ-04',
    badge: 'Manométrie & Optoélectronique',
    title: 'Analyse CO₂ & Oxygène Dissous (O₂)',
    description: "Carbodoseur manométrique et capteur optique d'oxygène pour prémunir les bières et sodas contre l'altération précoce.",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: 'Haute Sensibilité',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: "Mesure Manométrique du CO₂ et Optoélectronique de l'Oxygène Dissous",
      objective: "Garantir la tenue gazeuse optimale et prévenir le vieillissement organoleptique prématuré causé par l'oxygène dissous résiduel.",
      safety: "Vérification quotidienne de l'état de la cage de protection anti-éclatement pour les bouteilles en verre consigné.",
      rows: [
        { icon: 'cyclone', label: 'Appareillage :', value: 'Haffmans / Anton Paar Cbox QC, manomètre de perçage avec agitation constante.' },
        { icon: 'rule', label: 'Critère :', value: 'CO₂ entre 5.0 et 6.2 g/L selon produit ; O₂ total en bouteille < 50 ppb.' },
        { icon: 'shield', label: 'Impact :', value: "Maintien de l'effervescence, du pétillant et absence totale de goût d'oxydation." }
      ],
      steps: [
        'Fixation de la bouteille sur le banc de perçage avec joint d\'étanchéité haute pression.',
        'Perçage du bouchon/capsule et purge du volume de tête gazeux selon le protocole constructeur.',
        'Agitation vigoureuse jusqu’à équilibre thermodynamique pression/température.',
        'Lecture de la pression manométrique et corrélation numérique avec la table de solubilité de Henry.',
        'Mesure de l\'O₂ résiduel au niveau de la bague et dans le liquide via capteur optique à luminescence.'
      ]
    },
    display_order: 4,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'physico-chimie',
    code: 'METH-THERM-05',
    badge: 'Barème Thermique',
    title: 'Barème Thermique & Unités de Pasteurisation (UP)',
    description: "Calcul et validation de l'efficacité létale du pasteurisateur tunnel sur les levures et bactéries d'altération.",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: 'Thermodynamique',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Modélisation & Validation du Barème de Pasteurisation (UP)',
      objective: 'Garantir la destruction totale des micro-organismes contaminants tout en préservant le profil organoleptique et la couleur.',
      safety: "Inspection des zones de bris de verre à la sortie du tunnel et contrôle des barèmes d'aspersion d'eau recyclée.",
      rows: [
        { icon: 'device_thermostat', label: 'Outils :', value: 'Enregistreur autonome embarqué Redpost / PU-Monitor, thermocouples étalonnés.' },
        { icon: 'rule', label: 'Critère :', value: '15 à 25 UP pour bière blonde classique à 60 °C ; tolérance barème ±1.5 UP.' },
        { icon: 'inventory', label: 'Impact :', value: 'Stabilité microbiologique commerciale durant 12 mois sans cuisson thermique excessive.' }
      ],
      steps: [
        'Insertion de la sonde thermométrique au point le plus froid de la bouteille (tiers inférieur du culot).',
        "Lancement de l'enregistreur PU et introduction sur la chaîne de convoyage du pasteurisateur tunnel.",
        'Enregistrement de la courbe T° = f(t) tout au long des zones de préchauffe, maintien à 60 °C et refroidissement.',
        "Intégration numérique de l'équation de référence : UP = t × 1.393^(T - 60) où T est en °C."
      ]
    },
    display_order: 5,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'physico-chimie',
    code: 'METH-PHYS-06',
    badge: 'Tensiométrie',
    title: 'Tension Superficielle & Tenue de Mousse',
    description: "Évaluation des molécules tensioactives (protéines LTP1, iso-alpha-acides) et absence d'agents antimousses parasites.",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: 'Physico-chimie',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Tensiométrie & Tenue de la Mousse Brassicole (Nibem)',
      objective: 'Mesure quantitative des propriétés moussantes et détection des contaminations lipidiques destructrices de mousse.',
      safety: 'Nettoyage minutieux de la verrerie sans tensioactif pour éviter tout faux négatif.',
      rows: [
        { icon: 'bubble_chart', label: 'Matériel :', value: 'Tensiomètre à goutte / anneau de Du Noüy, appareil Nibem pour la persistance de mousse.' },
        { icon: 'rule', label: 'Critère :', value: 'Nibem > 240 secondes d\'affaissement ; tension superficielle ≥ 42 mN/m.' },
        { icon: 'sentiment_satisfied', label: 'Impact :', value: 'Expérience consommateur irréprochable et col de mousse onctueux et persistant.' }
      ],
      steps: [
        "Dégazage thermorégulé de l'échantillon et standardisation de la température à 20 °C.",
        'Injection standardisée sous gaz carbonique pour former le dôme de mousse dans le récipient de test.',
        "Mesure du temps d'effondrement de la mousse sur 10, 20 et 30 mm par des aiguilles à conductivité électrique.",
        'Vérification de la tension superficielle au tensiomètre : une baisse sous 40 mN/m indique un résidu de lubrifiant ou de détergent.'
      ]
    },
    display_order: 6,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'microbio',
    code: 'METH-BIO-07',
    badge: 'Microbiologie BPL',
    title: 'Isolement & Dénombrement Bactérien',
    description: "Ensemencement stérile sous hotte à flux laminaire, étalement par quadrants et dénombrement d'espèces anaérobies/aérobies.",
    level_label: '',
    percent: null,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: 'Aseptie Totale',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Isolement Bactérien, Ensemencement & Dénombrement en Milieu Aseptique',
      objective: 'Détection précoce des bactéries sauvages (Lactobacillus, Pediococcus, Pectinatus) et des levures sauvages.',
      safety: 'Autoclavage de tous les milieux de culture et consommables contaminés à 121 °C pendant 20 minutes avant élimination.',
      rows: [
        { icon: 'pest_control', label: 'Milieux :', value: 'Gélose PCA, MRS pour Lactobacilles/Pediocoques, gélose Sabouraud, filtration membrane 0.45 μm.' },
        { icon: 'rule', label: 'Critère :', value: '0 germe pathogène / 100 mL ; bactéries lactiques < 1 UFC/100 mL en produit fini.' },
        { icon: 'health_and_safety', label: 'Impact :', value: 'Protection absolue du consommateur et respect strict des normes de sécurité sanitaire HACCP.' }
      ],
      steps: [
        'Allumage de la hotte à flux laminaire 30 min avant le test et décontamination UV.',
        'Filtration sur membrane stérile en nitrate de cellulose de porosité 0.45 μm pour 250 mL de boisson.',
        'Dépôt délicat de la membrane sur gélose sélective appropriée (NBB, MRS, PCA).',
        "Incubation à l'étuve bactériologique à 28 °C ou 37 °C durant 48h à 7 jours sous atmosphère aérobie ou anaérobie.",
        'Dénombrement au compteur de colonies et confirmation morphologique par coloration de Gram au microscope 1000x.'
      ]
    },
    display_order: 7,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'physico-chimie',
    code: 'METH-MET-08',
    badge: 'Calibration BPL',
    title: 'Étalonnage des Équipements de Pointe',
    description: 'Calibrage rigoureux des spectrophotomètres UV-Vis, réfractomètres numériques Brix, oxymètres et balances de précision.',
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: 'Métrologie 100%',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Programme Métrologique Quotidien des Appareils de Laboratoire',
      objective: "Maintien de la chaîne d'étalonnage pour la conformité aux audits ISO 9001 et ISO 22000.",
      safety: 'Consignation immédiate de tout appareil présentant un écart supérieur à la tolérance maximale admise (TMA).',
      rows: [
        { icon: 'build_circle', label: 'Étalons :', value: 'Filtres optiques certifiés holmium, solutions Brix certifiées COFRAC, masses étalons classe E2.' },
        { icon: 'rule', label: 'Critère :', value: 'Dérive maximale tolérée < 0.05% sur lecture de transmittance et ±0.05 °Brix.' },
        { icon: 'lock', label: 'Impact :', value: 'Fiabilité incontestable des résultats lors des audits internes et externes de certification.' }
      ],
      steps: [
        'Balance de précision : test de répétabilité et d\'excentricité avec masse étalon de classe E2 certifiée.',
        'Spectrophotomètre : contrôle des longueurs d\'onde avec filtre didymium et linéarité photométrique au dichromate de potassium.',
        'Réfractomètre de laboratoire : zéro à l\'eau ultra-pure déionisée (0.00 °Brix) puis solution standard 10.00 °Brix.',
        'Enregistrement immédiat dans le registre métrologique avec date, valeur observée, dérive et visa du technologue.'
      ]
    },
    display_order: 8,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'microbio',
    code: 'METH-QHSE-09',
    badge: 'QHSE & BPL',
    title: 'Gestion des Non-Conformités & BPL',
    description: "Isolement physique des lots douteux, arbre des causes (Ishikawa / 5 Pourquoi) et déploiement d'actions correctives immédiates (CAPA).",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: 'Rigueur Absolue',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Gestion des Non-Conformités & Traçabilité selon les BPL',
      objective: "Système opérationnel de gestion des déviations qualité, isolement immédiat des lots et actions d'endiguement.",
      safety: 'Interdiction stricte de déblocage sans la double signature du Responsable Laboratoire et du Responsable Assurance Qualité.',
      rows: [
        { icon: 'report_problem', label: 'Procédure :', value: 'Fiche d\'incident qualité, consigne immédiate de blocage informatique et logistique.' },
        { icon: 'rule', label: 'Critère :', value: 'Réaction en moins de 15 minutes ; clôture documentée de l\'action sous 24 heures.' },
        { icon: 'assignment_turned_in', label: 'Impact :', value: "Éradication des risques de rappel produit et préservation de l'image de marque de l'usine." }
      ],
      steps: [
        "Dès qu'un résultat sort de la zone de garde : déclenchement immédiat de la contre-analyse sur échantillon jumeau.",
        'Si la non-conformité est confirmée : émission immédiate de l\'avis de blocage avec pose du ruban "LOT CONSIGNÉ - ANALYSE EN COURS".',
        'Alerte transmise en temps réel au chef de chaîne et au responsable qualité de l\'usine.',
        'Animation de la réunion d\'investigation avec le diagramme d\'Ishikawa (5M).',
        'Suivi du plan d\'action CAPA et validation des critères avant levée formelle de la consigne.'
      ]
    },
    display_order: 9,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'microbio',
    code: 'METH-BIO-10',
    badge: 'Microscopie',
    title: 'Viabilité Levurienne & Comptage Thoma',
    description: 'Évaluation de la viabilité des levures de fermentation au bleu de méthylène et dénombrement cellulaire sous microscope 1000x.',
    level_label: '',
    percent: null,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: 'Contrôle Fermentaire',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Viabilité Cellulaire au Bleu de Méthylène & Cellule de Thoma',
      objective: 'Contrôler la vitalité et la concentration de la levure brassicole avant chaque cycle de propagation ou fermentation.',
      safety: 'Manipulation aseptique à la flamme du bec Bunsen et décontamination de la lame après lecture.',
      rows: [
        { icon: 'biotech', label: 'Réactif :', value: 'Bleu de méthylène tamponné (pH 4.6), hématimètre cellule de Thoma.' },
        { icon: 'rule', label: 'Critère :', value: 'Viabilité ≥ 95% avant ensemencement des cuves de fermentation.' },
        { icon: 'verified', label: 'Impact :', value: 'Fermentation régulière, atténuation optimale et profil aromatique maîtrisé.' }
      ],
      steps: [
        'Homogénéisation du prélèvement de levain et dilution décimale en eau physiologique stérile.',
        'Mélange volume à volume avec la solution de bleu de méthylène puis attente 3 minutes.',
        'Dépôt sur cellule de Thoma et comptage sur 16 grands carrés au microscope optique.',
        'Calcul du taux de viabilité (% cellules incolores / total) et du taux de bourgeonnement.'
      ]
    },
    display_order: 10,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'sanitation',
    code: 'METH-COND-11',
    badge: 'Conditionnement',
    title: 'Étanchéité Capsules & Sertissage Ligne',
    description: 'Contrôle mécanique des têtes de sertissage et test de tenue à la surpression pour bouteilles verre et boîtes boisson.',
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: 'Contrôle Emballage',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: 'Contrôle de Sertissage & Test de Tenue à la Pression',
      objective: "Vérifier l'herméticité mécanique des fermetures sur les lignes d'embouteillage haute cadence.",
      safety: "Port des lunettes de protection obligatoire lors des essais destructifs d'éclatement.",
      rows: [
        { icon: 'build', label: 'Appareillage :', value: 'Banc de tenue à la pression (SecureSeal), projecteur de profil de serti, pied à coulisse numérique.' },
        { icon: 'rule', label: 'Critère :', value: 'Aucune fuite à 8–10 bars ; recouvrement du crochet de serti ≥ 45%.' },
        { icon: 'shield', label: 'Impact :', value: 'Prévention des micro-fuites, maintien du CO₂ et intégrité logistique jusqu\'au consommateur.' }
      ],
      steps: [
        'Prélèvement systématique sur chaque tête de sertisseuse/capsuleuse à chaque démarrage et changement de lot.',
        'Immersion en cuve transparente sous pression croissante jusqu’au seuil réglementaire.',
        'Mesure dimensionnelle des épaisseurs, hauteurs et profondeurs de cuvette sur coupe transversale.',
        'Consignation immédiate et réglage mécanique si une tête approche la limite de tolérance.'
      ]
    },
    display_order: 11,
    is_published: true
  },
  {
    skill_type: 'protocol',
    category: 'sanitation',
    code: 'METH-CIP-12',
    badge: 'Hygiène Ligne',
    title: 'Validation Eaux de Rinçage & Acide Peracétique',
    description: "Vérification rapide de l'élimination complète des désinfectants oxydants et tensioactifs avant reprise de soutirage.",
    level_label: '',
    percent: null,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: 'Libération Ligne',
    status_label: '',
    image_url: '',
    icon: 'science',
    metadata: {
      modalTitle: "Contrôle des Eaux de Dernier Rinçage & Résidus d'Acide Peracétique",
      objective: 'Autoriser le redémarrage de la production après désinfection CIP en confirmant zéro trace de désinfectant.',
      safety: 'Éviter tout contact cutané avec les solutions concentrées d’acide peracétique lors des vérifications amont.',
      rows: [
        { icon: 'sanitizer', label: 'Tests :', value: 'Bandelettes peroxydes haute sensibilité, titration iodométrique, conductivité en ligne.' },
        { icon: 'rule', label: 'Critère :', value: 'Acide peracétique résiduel < 0.5 ppm ; écart conductivité ≤ 5 μS/cm vs eau réseau.' },
        { icon: 'check_circle', label: 'Impact :', value: 'Libération aseptique rapide des lignes et sécurité chimique garantie du premier lot.' }
      ],
      steps: [
        'Prélèvement au point bas et en bout de soutireuse après le cycle de rinçage final.',
        'Test colorimétrique au réactif KI/amidon et lecture comparative sur bandelette peroxydes.',
        'Contrôle croisé du pH et de la conductivité par rapport à l’eau brute adoucie de référence.',
        'Signature du bon de libération hygiénique de ligne.'
      ]
    },
    display_order: 12,
    is_published: true
  },
  // Instruments
  {
    skill_type: 'instrument',
    category: 'metrology',
    code: null,
    badge: 'UV-VIS Spectro',
    title: 'Spectrophotomètre UV-Vis',
    description: "Dosage colorimétrique de l'amertume EBU, des polyphénols totaux et de l'indice de couleur EBC.",
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 1,
    footer_tag: '',
    status_label: 'Étalonnage photométrique',
    image_url: '',
    icon: 'biotech',
    metadata: {},
    display_order: 1,
    is_published: true
  },
  {
    skill_type: 'instrument',
    category: 'metrology',
    code: null,
    badge: '±0.01 °Brix',
    title: 'Réfractomètres & pH-Mètres',
    description: 'Contrôle strict des extraits primitifs, sucres résiduels des jus et sodas, et tampon pH.',
    level_label: '',
    percent: null,
    bar_color: 'bg-secondary',
    column_index: 1,
    footer_tag: '',
    status_label: 'Compensation T° automatique',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 2,
    is_published: true
  },
  {
    skill_type: 'instrument',
    category: 'metrology',
    code: null,
    badge: '1000x Immersion',
    title: 'Microscope Trinoculaire',
    description: 'Dénombrement cellulaire sur cellule de Thoma, viabilité au bleu de méthylène et morphologie bactérienne.',
    level_label: '',
    percent: null,
    bar_color: 'bg-primary',
    column_index: 2,
    footer_tag: '',
    status_label: 'Contrôle microscopique direct',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 3,
    is_published: true
  },
  {
    skill_type: 'instrument',
    category: 'metrology',
    code: null,
    badge: 'Barométrie',
    title: 'Analyseurs CO₂ / O₂ Anton Paar',
    description: "Carbodoseur automatisé assurant la régularité gazeuse et l'absence d'air parasite sur bouteilles et canettes.",
    level_label: '',
    percent: null,
    bar_color: 'bg-secondary',
    column_index: 2,
    footer_tag: '',
    status_label: 'Validation étanchéité capsule',
    image_url: '',
    icon: 'science',
    metadata: {},
    display_order: 4,
    is_published: true
  }
]

const projectsData = []

async function main() {
  console.log('[SEED] Démarrage de l’initialisation des données...')

  // 1. Profil
  console.log('[SEED] Traitement du profil...')
  const { data: existingProfiles } = await supabase.from('profiles').select('id').limit(1)
  let profileId
  if (existingProfiles && existingProfiles.length > 0) {
    profileId = existingProfiles[0].id
    const { error } = await supabase.from('profiles').update(profileData).eq('id', profileId)
    if (error) throw error
    console.log('[SEED] Profil mis à jour (ID existant).')
  } else {
    const { data, error } = await supabase.from('profiles').insert([{ ...profileData }]).select('id').single()
    if (error) throw error
    profileId = data.id
    console.log('[SEED] Profil créé.')
  }

  // 2. Expériences
  console.log('[SEED] Traitement des expériences...')
  for (const exp of experiencesData) {
    const { data: existing } = await supabase.from('experiences').select('id').eq('slug', exp.slug).maybeSingle()
    const payload = { ...exp, profile_id: profileId }
    if (existing) {
      await supabase.from('experiences').update(payload).eq('id', existing.id)
      console.log(`[SEED] Experience mise à jour : ${exp.company}`)
    } else {
      await supabase.from('experiences').insert([payload])
      console.log(`[SEED] Experience créée : ${exp.company}`)
    }
  }

  // 3. Formations
  console.log('[SEED] Traitement des formations...')
  for (const edu of educationsData) {
    const { data: existing } = await supabase.from('educations').select('id').eq('degree_title', edu.degree_title).eq('institution', edu.institution).maybeSingle()
    const payload = { ...edu, profile_id: profileId }
    if (existing) {
      await supabase.from('educations').update(payload).eq('id', existing.id)
      console.log(`[SEED] Formation mise à jour : ${edu.degree_title}`)
    } else {
      await supabase.from('educations').insert([payload])
      console.log(`[SEED] Formation créée : ${edu.degree_title}`)
    }
  }

  // 4. Certifications
  console.log('[SEED] Traitement des certifications...')
  for (const cert of certificationsData) {
    const { data: existing } = await supabase.from('certifications').select('id').eq('code', cert.code).maybeSingle()
    const payload = { ...cert, profile_id: profileId }
    if (existing) {
      await supabase.from('certifications').update(payload).eq('id', existing.id)
      console.log(`[SEED] Certification mise à jour : ${cert.code}`)
    } else {
      await supabase.from('certifications').insert([payload])
      console.log(`[SEED] Certification créée : ${cert.code}`)
    }
  }

  // 5. Compétences (compétences + protocoles + instruments)
  console.log('[SEED] Traitement des compétences...')
  for (const skill of skillsData) {
    const where = skill.code
      ? { code: skill.code }
      : { title: skill.title, skill_type: skill.skill_type }
    const { data: existing } = await supabase.from('skills').select('id').match(where).maybeSingle()
    const payload = { ...skill, profile_id: profileId }
    if (existing) {
      await supabase.from('skills').update(payload).eq('id', existing.id)
      console.log(`[SEED] Compétence mise à jour : ${skill.title}`)
    } else {
      await supabase.from('skills').insert([payload])
      console.log(`[SEED] Compétence créée : ${skill.title}`)
    }
  }

  // 6. Projets (aucun pour le moment — pas de projets inventés)
  console.log('[SEED] Aucun projet à importer (aucun projet réel dans les fichiers source).')

  console.log('[SEED] Initialisation terminée avec succès.')
  console.log(`[SEED] Profil ID : ${profileId}`)
}

main().catch((err) => {
  console.error('[SEED] Erreur fatale :', err)
  process.exit(1)
})
