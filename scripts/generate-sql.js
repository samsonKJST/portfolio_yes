import { writeFileSync } from 'fs'

function sqlString(val) {
  return "'" + String(val || '').replace(/'/g, "''") + "'"
}

function sqlJson(val) {
  return "'" + JSON.stringify(val || {}).replace(/'/g, "''") + "'::jsonb"
}

function sqlArray(val) {
  if (!Array.isArray(val) || val.length === 0) return "'{}'::text[]"
  const items = val.map(v => sqlString(v)).join(',')
  return `ARRAY[${items}]::text[]`
}

// Construit une ligne VALUES à partir d'un tableau de fragments SQL, joints par des virgules
function valuesRow(fragments) {
  return '    (' + fragments.join(',\n    ') + ')'
}

const lines = []
lines.push('-- ============================================================================')
lines.push('-- Portfolio Jean Yves Diomandé — Script d’initialisation des données')
lines.push('-- À exécuter dans Supabase Dashboard > SQL Editor')
lines.push('-- Ce script contourne RLS (exécution avec privilèges superutilisateur)')
lines.push('-- Idempotent : utilise ON CONFLICT pour éviter les doublons')
lines.push('-- Ne supprime aucune donnée existante')
lines.push('-- ============================================================================')
lines.push('')
lines.push('-- Ajout des contraintes d’unicité pour l’idempotence (si non déjà présentes)')
lines.push('DO $$')
lines.push('BEGIN')
lines.push("  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'profiles_profile_code_key') THEN")
lines.push("    ALTER TABLE public.profiles ADD CONSTRAINT profiles_profile_code_key UNIQUE (profile_code);")
lines.push('  END IF;')
lines.push('END $$;')
lines.push('')
lines.push('DO $$')
lines.push('BEGIN')
lines.push("  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'educations_profile_degree_unique') THEN")
lines.push("    ALTER TABLE public.educations ADD CONSTRAINT educations_profile_degree_unique UNIQUE (profile_id, degree_title);")
lines.push('  END IF;')
lines.push('END $$;')
lines.push('')
lines.push('DO $$')
lines.push('BEGIN')
lines.push("  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'skills_profile_type_title_unique') THEN")
lines.push("    ALTER TABLE public.skills ADD CONSTRAINT skills_profile_type_title_unique UNIQUE (profile_id, skill_type, title);")
lines.push('  END IF;')
lines.push('END $$;')
lines.push('')
lines.push('DO $$')
lines.push('DECLARE')
lines.push('  v_profile_id UUID;')
lines.push('BEGIN')
lines.push('')

// ─── PROFIL ───
lines.push('  -- 1. PROFIL')
lines.push('  INSERT INTO public.profiles (')
lines.push('    profile_code, full_name, short_name, initials, subtitle, title,')
lines.push('    hero_kicker, bio, footer_bio, operational_status, current_site_badge,')
lines.push('    availability_label, is_available, compliance_badge, specialty_badge,')
lines.push('    hero_badge_value, hero_badge_label, age_label, personal_status_label,')
lines.push('    location, secondary_location, phone_primary, phone_secondary, email,')
lines.push('    linkedin_url, whatsapp_url, portrait_url, hero_photo_url, cv_image_url,')
lines.push('    home_metrics, core_pillars, laboratory_telemetry, is_published')
lines.push('  ) VALUES')
lines.push(valuesRow([
  sqlString('DM-2026-LAB'),
  sqlString('Diomande Massa Jean Yves'),
  sqlString("Diomande M. J. Yves"),
  sqlString('DM'),
  sqlString('Laboratoire & Qualité Agro'),
  sqlString('Technologue de Laboratoire & Spécialiste Contrôle Qualité Agroalimentaire'),
  sqlString('Contrôle Qualité • Laboratoire • R&D'),
  sqlString("Technologue de laboratoire spécialisé en contrôle qualité agroalimentaire, avec une expertise en analyses physico-chimiques, microbiologie appliquée et sanitation industrielle. Hybride laboratoire / digital."),
  sqlString("Portfolio professionnel — Diomande Massa Jean Yves — Tous droits réservés."),
  sqlString('ACTIF'),
  sqlString('Bouaflé / Abidjan'),
  sqlString('Disponible immédiatement'),
  'true',
  sqlString('Conforme HACCP & ISO 22000'),
  sqlString('Contrôle Qualité Agroalimentaire'),
  sqlString('3+'),
  sqlString('Expériences Industrielles'),
  sqlString(''),
  sqlString(''),
  sqlString("Bouaflé / Abidjan, Côte d'Ivoire"),
  sqlString(''),
  sqlString('+225 05 03 39 20 42'),
  sqlString('+225 01 04 39 23 03'),
  sqlString('yvesdiomande674@gmail.com'),
  sqlString('https://www.linkedin.com/in/massa-jean-yves-diomande-586ba3328'),
  sqlString('https://wa.me/2250503392042'),
  sqlString('/images/portrait-jean-yves.png'),
  sqlString(''),
  sqlString('/images/cv-diomande-jean-yves.jpg'),
  sqlJson([
    { code: 'IND-01', icon: 'factory', value: '3+', label: 'Expériences Industrielles', description: 'Solibra CI, Ballo Ivoire Food, Neti', progress: 85 },
    { code: 'IND-02', icon: 'verified_user', value: '100%', label: 'Conformité Sanitaire', description: 'Normes HACCP, ISO 22000 & Bonnes Pratiques', progress: 100 },
    { code: 'IND-03', icon: 'query_stats', value: '8+', label: 'Méthodes de Dosage', description: 'Dureté, chlorures, pH, °Brix, CO2 & O2', progress: 90 },
    { code: 'IND-04', icon: 'insights', value: 'Dual', label: 'Compétence Hybride', description: 'Biochimie R&D + Digital, Design & Marchés', progress: 95 }
  ]),
  sqlJson([
    { id: 'PILIER 01', icon: 'biotech', title: 'Rigueur Scientifique & Laboratoire', description: 'Maîtrise approfondie des protocoles d’analyse physico-chimique et microbiologique. Surveillance de pasteurisation, détection de non-conformités et conformité aux standards agroalimentaires internationaux.', tagsTitle: 'Protocoles Clés Maîtrisés :', tags: ['Dureté de l’eau', 'Dosage chlorures', 'Microbiologie & Isolement', 'Gazométrie CO2 / O2', 'Spectrophotométrie'] },
    { id: 'PILIER 02', icon: 'palette', title: 'Technologies Numériques & Design', description: "Capacité créative et maîtrise d'outils visuels professionnels. Création graphique sur Adobe Photoshop, vulgarisation de concepts biochimiques, blogging tech et prompt engineering IA pour l'optimisation des rapports.", tagsTitle: 'Outils & Compétences :', tags: ['Adobe Photoshop', 'IA Générative / ChatGPT', 'Design Graphique', 'Culture Sécurité White-Hat'] },
    { id: 'PILIER 03', icon: 'trending_up', title: 'Analyse de Marchés & Précision', description: "Discipline mathématique et gestion des risques issue de la pratique des marchés cryptos et du trading sur Binance. Esprit d'analyse méthodique, gestion des variables complexes et maîtrise émotionnelle sous pression.", tagsTitle: "Domaines d'Analyse :", tags: ['Trading Quant & Spot', 'Écosystème Blockchain', 'Formation Hasheur', 'Gestion du Risque'] }
  ]),
  sqlJson({
    bannerLocation: 'Bouaflé / Abidjan',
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
    spotlightDescription: 'Contrôles quotidiens sur lignes d’embouteillage et salles blanches.',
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
  }),
  'true'
]))
lines.push('  ON CONFLICT (profile_code) DO NOTHING')
lines.push('  RETURNING id INTO v_profile_id;')
lines.push('')
lines.push('  -- Si le profil existait déjà, récupérer son ID')
lines.push('  IF v_profile_id IS NULL THEN')
lines.push("    SELECT id INTO v_profile_id FROM public.profiles WHERE profile_code = 'DM-2026-LAB' LIMIT 1;")
lines.push('  END IF;')
lines.push('')

// ─── EXPÉRIENCES ───
lines.push('  -- 2. EXPÉRIENCES')
lines.push('  INSERT INTO public.experiences (profile_id, slug, ref_code, company, company_short, role, contract_type, location, period_label, duration_label, start_date, end_date, is_current, is_featured, status_badge, summary, missions_title, missions, kpis, media_items, applied_skills, logo_url, icon, display_order, is_published) VALUES')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('solibra-ci-bouafle'),
  sqlString('REF-SOL-BFL-LAB'),
  sqlString('Solibra CI'),
  sqlString('Solibra CI · Bouaflé'),
  sqlString("Technologue de Laboratoire — Contrôle Qualité Brassicole"),
  sqlString('CDI'),
  sqlString("Bouaflé, Côte d'Ivoire"),
  sqlString('Jan. 2024 – Aujourd’hui'),
  sqlString('2 ans +'),
  sqlString('2024-01-01'),
  'NULL',
  'true',
  'true',
  sqlString('Poste Actif'),
  sqlString("Contrôle qualité sur lignes de production de boissons brassicole. Analyses physico-chimiques, dosage des chlorures, dureté de l'eau, gazométrie CO₂/O₂ et suivi du barème de pasteurisation."),
  sqlString("Missions Spécifiques & Analyses Opérationnelles"),
  sqlJson([
    { title: 'Analyses physico-chimiques', description: 'pH, dureté, chlorures, °Brix sur moût et bière finie' },
    { title: 'Gazométrie', description: 'Mesure du CO₂ et de l’oxygène dissous (O₂) sur ligne d’embouteillage' },
    { title: 'Barème de pasteurisation', description: 'Calcul des Unités de Pasteurisation (UP) sur tunnel pasteurisateur' },
    { title: 'Microbiologie', description: 'Isolement et dénombrement bactérien selon BPL' },
    { title: 'Sanitation CIP', description: 'Contrôle des solutions de nettoyage et neutralité des rinçages' }
  ]),
  sqlJson([
    { label: 'Conformité lots', value: '100%', highlight: true },
    { label: 'O₂ résiduel', value: '< 50 ppb', highlight: false },
    { label: 'CO₂ cible', value: '5.0–6.2 g/L', highlight: false },
    { label: 'UP moyennes', value: '18.5', highlight: false }
  ]),
  "'[]'::jsonb",
  sqlArray(['Dureté de l’eau', 'Dosage chlorures', 'Gazométrie CO2 / O2', 'Barème Pasteurisation', 'Microbiologie & Isolement']),
  "''",
  sqlString('factory'),
  '1',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('ballo-ivoire-food-abidjan'),
  sqlString('REF-BIF-ABD-QC'),
  sqlString('Ballo Ivoire Food'),
  sqlString('Ballo Ivoire Food · Abidjan'),
  sqlString('Technologue Contrôle Qualité — Agroalimentaire'),
  sqlString('CDD'),
  sqlString("Abidjan, Côte d'Ivoire"),
  sqlString('Mar. 2022 – Déc. 2023'),
  sqlString('1 an 10 mois'),
  sqlString('2022-03-01'),
  sqlString('2023-12-31'),
  'false',
  'true',
  sqlString('Terminé'),
  sqlString("Assurance qualité sur produits alimentaires transformés. Contrôles microbiologiques, conformité sanitaire HACCP et gestion des non-conformités en production."),
  sqlString("Missions Spécifiques & Analyses Opérationnelles"),
  sqlJson([
    { title: 'Contrôle qualité produit', description: 'Analyses physico-chimiques et microbiologiques sur produits finis' },
    { title: 'Conformité HACCP', description: 'Suivi des plans de maîtrise sanitaire et audits de zone' },
    { title: 'Gestion des non-conformités', description: 'Fiches d’incident, blocage de lots et actions correctives CAPA' },
    { title: 'Étalonnage équipements', description: 'Vérification des instruments de laboratoire et balances de précision' }
  ]),
  sqlJson([
    { label: 'Lots bloqués', value: '0', highlight: true },
    { label: 'Audits passés', value: '12', highlight: false },
    { label: 'Non-conformités', value: '3', highlight: false },
    { label: 'Taux de conformité', value: '99%', highlight: false }
  ]),
  "'[]'::jsonb",
  sqlArray(['Microbiologie & Isolement', 'Gestion des Non-Conformités & Démarche HACCP', 'Analyses Physico-Chimiques']),
  "''",
  sqlString('science'),
  '2',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('neti-cote-divoire'),
  sqlString('REF-NETI-CI'),
  sqlString('NETI'),
  sqlString("NETI · Côte d'Ivoire"),
  sqlString('Technicien de Laboratoire — Contrôle Qualité'),
  sqlString('Stage'),
  sqlString("Côte d'Ivoire"),
  sqlString('Juin. 2021 – Fév. 2022'),
  sqlString('9 mois'),
  sqlString('2021-06-01'),
  sqlString('2022-02-28'),
  'false',
  'false',
  sqlString('Terminé'),
  sqlString("Première expérience en laboratoire de contrôle qualité. Assistance aux analyses physico-chimiques, préparation d'échantillons et tenue du registre métrologique."),
  sqlString("Missions Spécifiques & Analyses Opérationnelles"),
  sqlJson([
    { title: 'Préparation d’échantillons', description: 'Réception, conditionnement et préparation des échantillons pour analyse' },
    { title: 'Assistance analytique', description: 'Support aux dosages de dureté, pH et chlorures' },
    { title: 'Registre métrologique', description: 'Consignation des étalonnages et vérifications d’instruments' },
    { title: 'Nettoyage et sanitation', description: 'Entretien du matériel de laboratoire et hygiène des paillasses' }
  ]),
  sqlJson([
    { label: 'Échantillons traités', value: '200+', highlight: true },
    { label: 'Étalonnages consignés', value: '45', highlight: false },
    { label: 'Taux d’erreur', value: '0%', highlight: false }
  ]),
  "'[]'::jsonb",
  sqlArray(['Analyses Physico-Chimiques', 'Étalonnage des Équipements de Pointe']),
  "''",
  sqlString('science'),
  '3',
  'true'
]))
lines.push('  ON CONFLICT (slug) DO NOTHING;')
lines.push('')

// ─── FORMATIONS ───
lines.push('  -- 3. FORMATIONS')
lines.push('  INSERT INTO public.educations (profile_id, period_label, start_year, end_year, badge, icon, degree_title, subtitle, institution, location, details, is_highlighted, display_order, is_published) VALUES')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('2023 - 2024'),
  '2023',
  '2024',
  sqlString("BAC+2 DIPLÔME D’ÉTAT"),
  sqlString('school'),
  sqlString('BTS en Industrie Agroalimentaire et Chimie (IACC)'),
  sqlString('Option Contrôle de Qualité'),
  sqlString("Lycée Technique et Professionnel de Yopougon"),
  sqlString("Abidjan, Côte d'Ivoire"),
  sqlString('Spécialisation avancée en contrôle microbiologique, chimie analytique des aliments, cinétique enzymatique et management de la qualité industrielle.'),
  'true',
  '1',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('2021 - 2022'),
  '2021',
  '2022',
  sqlString('BACCALAURÉAT SCIENTIFIQUE'),
  sqlString('science'),
  sqlString("BAC F7 • Biochimie & Sciences Biologiques"),
  sqlString("Sciences Biologiques et Techniques"),
  sqlString('Lycée Technique de Yopougon'),
  sqlString("Abidjan, Côte d'Ivoire"),
  sqlString("Études poussées des réactions enzymatiques, bactériologie générale, biochimie structurale et métabolique, chimie analytique et immunologie."),
  'true',
  '2',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('2018 - 2019'),
  '2018',
  '2019',
  sqlString('BREVET NATIONAL'),
  sqlString('history_edu'),
  sqlString("BEPC (Brevet d’Études du Premier Cycle)"),
  sqlString("Cycle Secondaire"),
  sqlString("Collège Le Petit Champion d'Abobo"),
  sqlString("Abobo, Abidjan, Côte d'Ivoire"),
  sqlString("Socle solide en sciences physiques, mathématiques et biologie générale."),
  'false',
  '3',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('2013 - 2014'),
  '2013',
  '2014',
  sqlString('CERTIFICAT INITIAL'),
  sqlString('menu_book'),
  sqlString("CEPE (Certificat d’Études Primaires Élémentaires)"),
  sqlString("Cycle Primaire"),
  sqlString("Groupe Scolaire Les Hirondelles d'Abobo"),
  sqlString("Abobo, Abidjan, Côte d'Ivoire"),
  sqlString("Parcours d'initiation et fondamentaux académiques avec mention d'excellence."),
  'false',
  '4',
  'true'
]))
lines.push('  ON CONFLICT (profile_id, degree_title) DO NOTHING;')
lines.push('')

// ─── CERTIFICATIONS ───
lines.push('  -- 4. CERTIFICATIONS')
lines.push('  INSERT INTO public.certifications (profile_id, code, icon, is_highlighted, title, description, issuer, meta_label, meta_value, credential_url, issued_at, display_order, is_published) VALUES')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('QC-PHARMA'),
  sqlString('medication'),
  'true',
  sqlString("Formation en Pharmacologie & Contrôle Qualité Pharmaceutiques"),
  sqlString("Validation des principes de fabrication des spécialités pharmaceutiques, respect des Bonnes Pratiques de Fabrication (BPF), analyses physico-chimiques des principes actifs et traçabilité réglementaire."),
  sqlString(''),
  sqlString("Domaine"),
  sqlString('Pharmacie & QHSE'),
  sqlString(''),
  'NULL',
  '1',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('FIN-TRAD-01'),
  sqlString('trending_up'),
  'false',
  sqlString("Formation en Trading sur Binance"),
  sqlString("Exécution d'ordres avancés (Limit, Stop-Limit, OCO), lecture approfondie de carnets d'ordres, gestion des positions spot et compréhension des indicateurs mathématiques (RSI, MACD, Fibonacci)."),
  sqlString('Binance Exchange'),
  sqlString('Marchés'),
  sqlString('Binance Exchange'),
  sqlString(''),
  'NULL',
  '2',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('BC-HASHEUR'),
  sqlString('token'),
  'false',
  sqlString("Formation en Crypto avec Hasheur"),
  sqlString("Parcours complet dispensé par Owen Simonin (Hasheur) : mécanismes de décentralisation, protocoles DeFi, sécurisation hardware wallet et stratégie patrimoniale numérique."),
  sqlString("Hasheur Media"),
  sqlString("Certification"),
  sqlString('Hasheur Media • Web3'),
  sqlString(''),
  'NULL',
  '3',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('AI-GPT-PRO'),
  sqlString('neurology'),
  'false',
  sqlString("Formation en IA (ChatGPT)"),
  sqlString("Utilisation avancée des agents conversationnels pour le traitement de données scientifiques, la modélisation de comptes-rendus et le prototypage d'idées éditoriales."),
  sqlString(''),
  sqlString('Application'),
  sqlString('LLM & Prompt Engineering'),
  sqlString(''),
  'NULL',
  '4',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('DSGN-ADOBE'),
  sqlString('brush'),
  'false',
  sqlString('Formation Adobe Photoshop'),
  sqlString("Détourage haute précision, retouche photographique, compositions multicalques et préparation de fichiers graphiques pour l'impression industrielle ou la diffusion web."),
  sqlString(''),
  sqlString('Outil'),
  sqlString('Suite Graphique Adobe'),
  sqlString(''),
  'NULL',
  '5',
  'true'
]) + ',')
lines.push(valuesRow([
  'v_profile_id',
  sqlString('SEC-WHITEHAT'),
  sqlString('lock'),
  'false',
  sqlString("Sensibilisation White Hat (Hacking Éthique)"),
  sqlString("Compréhension des vulnérabilités de réseaux industriels, protection contre l'exfiltration de données confidentielles de R&D et hygiène informatique appliquée au secteur agro-industriel."),
  sqlString(''),
  sqlString('Sécurité'),
  sqlString('Hacking Éthique Amateur'),
  sqlString(''),
  'NULL',
  '6',
  'true'
]))
lines.push('  ON CONFLICT (code) DO NOTHING;')
lines.push('')

// ─── COMPÉTENCES ───
lines.push('  -- 5. COMPÉTENCES (barres, protocoles, instruments)')
lines.push('  INSERT INTO public.skills (profile_id, skill_type, category, code, badge, title, description, level_label, percent, bar_color, column_index, footer_tag, status_label, image_url, icon, metadata, display_order, is_published) VALUES')

function skillRow(type, category, code, badge, title, desc, level, pct, color, col, footer, status, img, icon, meta, order, pub) {
  return valuesRow([
    'v_profile_id', sqlString(type), sqlString(category), code ? sqlString(code) : 'NULL',
    sqlString(badge), sqlString(title), sqlString(desc), sqlString(level),
    String(pct), sqlString(color), String(col), sqlString(footer), sqlString(status),
    sqlString(img), sqlString(icon), meta, String(order), pub ? 'true' : 'false'
  ])
}

lines.push(skillRow('bar', 'general', '', '', 'Analyses Physico-Chimiques (pH, Dureté, Chlorures, Brix)', 'Titrage automatique, complexométrie EDTA, réfractométrie numérique de précision', '98% • Expert', 98, 'bg-primary', 1, '', '', '', 'science', sqlJson({}), 1, true) + ',')
lines.push(skillRow('bar', 'general', '', '', 'Sanitation & Dosage Soude/Acide en Station CIP', 'Dosages volumétriques, vérification de neutralité finale, contrôle des cycles thermiques', '95% • Maîtrisé', 95, 'bg-secondary', 1, '', '', '', 'science', sqlJson({}), 2, true) + ',')
lines.push(skillRow('bar', 'general', '', '', 'Contrôle Gaz Dissous (CO₂ Manométrique & O₂ Dissous Optique)', 'Équipements Anton Paar/Haffmans, calculs de pression d’équilibre, dégazage sous vide', '92% • Opérationnel', 92, 'bg-primary', 1, '', '', '', 'science', sqlJson({}), 3, true) + ',')
lines.push(skillRow('bar', 'general', '', '', 'Microbiologie Appliquée & Isolement Bactérien (BPL)', 'Ensemencement en boîte, coloration de Gram, comptage de colonies, observation au microscope', '94% • Rigoureux', 94, 'bg-secondary', 2, '', '', '', 'science', sqlJson({}), 4, true) + ',')
lines.push(skillRow('bar', 'general', '', '', 'Gestion des Non-Conformités & Démarche HACCP', "Fiches d'anomalies, consignation des lots, audits de zone aseptique, conformité ISO 22000", '96% • Avancé', 96, 'bg-primary', 2, '', '', '', 'science', sqlJson({}), 5, true) + ',')
lines.push(skillRow('bar', 'general', '', '', 'Barème Pasteurisation & Mesure de Tension Superficielle', 'Calcul des Unités de Pasteurisation (UP), tenue de mousse Nibem, analyse tensiométrique', '91% • Opérationnel', 91, 'bg-secondary', 2, '', '', '', 'science', sqlJson({}), 6, true) + ',')

function protocolRow(code, badge, title, desc, color, col, footer, icon, metaJson, order, pub) {
  return valuesRow([
    'v_profile_id', sqlString('protocol'), sqlString(code.split('-')[0].toLowerCase()), sqlString(code),
    sqlString(badge), sqlString(title), sqlString(desc), sqlString(''), 'NULL', sqlString(color), String(col), sqlString(footer), sqlString(''), sqlString(''),     sqlString(icon), metaJson, String(order), pub ? 'true' : 'false'
  ])
}

lines.push(protocolRow('METH-PC-01', 'Potentiométrie', 'Mesure Précise du pH & Conductivité', "Caractérisation ionique fine du moût, de l'eau brassicole et des boissons finies. Étalonnage bi-point (pH 4.01, 7.00, 10.01).", 'bg-primary', 1, 'Maîtrise Avancée', 'science', sqlJson({
  modalTitle: 'Protocole Standardisé de Mesure du pH & Conductivité',
  objective: "Mesure de précision de l'activité des ions hydrogène (H⁺) et de la force ionique dans l'eau brute, l'eau traitée, le moût de brasserie et la bière finie.",
  safety: "BPL : port de lunettes, gants nitrile. Remplacement mensuel de la solution de KCl 3M de remplissage de l'électrode de référence.",
  rows: [
    { icon: 'speed', label: 'Instrument :', value: 'pH-mètre différentiel avec sonde de compensation thermique ATC & conductimètre WTW.' },
    { icon: 'rule', label: 'Critère :', value: 'Écart maximal ±0.02 pH. Conductivité < 400 μS/cm sur eau osmosée.' },
    { icon: 'trending_up', label: 'Impact :', value: 'Conservation enzymatique lors de l’empâtage et intégrité organoleptique finale.' }
  ],
  steps: [
    'Étalonnage préalable avec trois solutions tampons certifiées (pH 4.01, 7.00 et 10.01) à 20 °C.',
    "Rinçage de l'électrode à l'eau ultra-pure déionisée et séchage par tamponnement doux sans frotter.",
    'Dégazage préalable impératif de la boisson gazeuse via agitation sous vide ou sonication ultrasonique pour éliminer le CO₂ perturbateur.',
    "Immersion sous agitation magnétique constante jusqu'à stabilisation du signal de compensation automatique de température (ATC)."
  ]
}), 7, true) + ',')

lines.push(protocolRow('METH-CIP-02', 'Nettoyage en Place', 'Dosage de la Soude (NaOH) & Acides CIP', 'Titrage acidi-alcalimétrique pour le contrôle de concentration des solutions de nettoyage des cuves et embouteilleuses.', 'bg-primary', 1, 'Haute Fréquence', 'science', sqlJson({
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
}), 8, true) + ',')

lines.push(protocolRow('METH-EAU-03', 'Complexométrie', 'Dureté Totale (TH) & Ions Chlorure', 'Dosage par l\'EDTA (complexométrie) et méthode de Mohr (AgNO₃) pour le suivi de la dureté calcique et des chlorures.', 'bg-primary', 1, 'Contrôle Amont', 'science', sqlJson({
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
}), 9, true) + ',')

lines.push(protocolRow('METH-GAZ-04', 'Manométrie & Optoélectronique', 'Analyse CO₂ & Oxygène Dissous (O₂)', 'Carbodoseur manométrique et capteur optique d\'oxygène pour prémunir les bières et sodas contre l\'altération précoce.', 'bg-primary', 1, 'Haute Sensibilité', 'science', sqlJson({
  modalTitle: "Mesure Manométrique du CO₂ et Optoélectronique de l'Oxygène Dissous",
  objective: "Garantir la tenue gazeuse optimale et prévenir le vieillissement organoleptique prématuré causé par l'oxygène dissous résiduel.",
  safety: "Vérification quotidienne de l'état de la cage de protection anti-éclatement pour les bouteilles en verre consigné.",
  rows: [
    { icon: 'cyclone', label: 'Appareillage :', value: 'Haffmans / Anton Paar Cbox QC, manomètre de perçage avec agitation constante.' },
    { icon: 'rule', label: 'Critère :', value: 'CO₂ entre 5.0 et 6.2 g/L selon produit ; O₂ total en bouteille < 50 ppb.' },
    { icon: 'shield', label: 'Impact :', value: "Maintien de l'effervescence, du pétillant et absence totale de goût d'oxydation." }
  ],
  steps: [
    'Fixation de la bouteille sur le banc de perçage avec joint d’étanchéité haute pression.',
    'Perçage du bouchon/capsule et purge du volume de tête gazeux selon le protocole constructeur.',
    'Agitation vigoureuse jusqu’à équilibre thermodynamique pression/température.',
    'Lecture de la pression manométrique et corrélation numérique avec la table de solubilité de Henry.',
    'Mesure de l’O₂ résiduel au niveau de la bague et dans le liquide via capteur optique à luminescence.'
  ]
}), 10, true) + ',')

lines.push(protocolRow('METH-THERM-05', 'Barème Thermique', 'Barème Thermique & Unités de Pasteurisation (UP)', 'Calcul et validation de l\'efficacité létale du pasteurisateur tunnel sur les levures et bactéries d\'altération.', 'bg-primary', 1, 'Thermodynamique', 'science', sqlJson({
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
}), 11, true) + ',')

lines.push(protocolRow('METH-PHYS-06', 'Tensiométrie', 'Tension Superficielle & Tenue de Mousse', "Évaluation des molécules tensioactives (protéines LTP1, iso-alpha-acides) et absence d'agents antimousses parasites.", 'bg-primary', 2, 'Physico-chimie', 'science', sqlJson({
  modalTitle: 'Tensiométrie & Tenue de la Mousse Brassicole (Nibem)',
  objective: 'Mesure quantitative des propriétés moussantes et détection des contaminations lipidiques destructrices de mousse.',
  safety: 'Nettoyage minutieux de la verrerie sans tensioactif pour éviter tout faux négatif.',
  rows: [
    { icon: 'bubble_chart', label: 'Matériel :', value: 'Tensiomètre à goutte / anneau de Du Noüy, appareil Nibem pour la persistance de mousse.' },
    { icon: 'rule', label: 'Critère :', value: 'Nibem > 240 secondes d’affaissement ; tension superficielle ≥ 42 mN/m.' },
    { icon: 'sentiment_satisfied', label: 'Impact :', value: 'Expérience consommateur irréprochable et col de mousse onctueux et persistant.' }
  ],
  steps: [
    "Dégazage thermorégulé de l'échantillon et standardisation de la température à 20 °C.",
    'Injection standardisée sous gaz carbonique pour former le dôme de mousse dans le récipient de test.',
    "Mesure du temps d'effondrement de la mousse sur 10, 20 et 30 mm par des aiguilles à conductivité électrique.",
    'Vérification de la tension superficielle au tensiomètre : une baisse sous 40 mN/m indique un résidu de lubrifiant ou de détergent.'
  ]
}), 12, true) + ',')

lines.push(protocolRow('METH-BIO-07', 'Microbiologie BPL', 'Isolement & Dénombrement Bactérien', 'Ensemencement stérile sous hotte à flux laminaire, étalement par quadrants et dénombrement d’espèces anaérobies/aérobies.', 'bg-secondary', 2, 'Aseptie Totale', 'science', sqlJson({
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
}), 13, true) + ',')

lines.push(protocolRow('METH-MET-08', 'Calibration BPL', 'Étalonnage des Équipements de Pointe', 'Calibrage rigoureux des spectrophotomètres UV-Vis, réfractomètres numériques Brix, oxymètres et balances de précision.', 'bg-primary', 2, 'Métrologie 100%', 'science', sqlJson({
  modalTitle: 'Programme Métrologique Quotidien des Appareils de Laboratoire',
  objective: "Maintien de la chaîne d'étalonnage pour la conformité aux audits ISO 9001 et ISO 22000.",
  safety: 'Consignation immédiate de tout appareil présentant un écart supérieur à la tolérance maximale admise (TMA).',
  rows: [
    { icon: 'build_circle', label: 'Étalons :', value: 'Filtres optiques certifiés holmium, solutions Brix certifiées COFRAC, masses étalons classe E2.' },
    { icon: 'rule', label: 'Critère :', value: 'Dérive maximale tolérée < 0.05% sur lecture de transmittance et ±0.05 °Brix.' },
    { icon: 'lock', label: 'Impact :', value: 'Fiabilité incontestable des résultats lors des audits internes et externes de certification.' }
  ],
  steps: [
    'Balance de précision : test de répétabilité et d’excentricité avec masse étalon de classe E2 certifiée.',
    'Spectrophotomètre : contrôle des longueurs d’onde avec filtre didymium et linéarité photométrique au dichromate de potassium.',
    'Réfractomètre de laboratoire : zéro à l’eau ultra-pure déionisée (0.00 °Brix) puis solution standard 10.00 °Brix.',
    'Enregistrement immédiat dans le registre métrologique avec date, valeur observée, dérive et visa du technologue.'
  ]
}), 14, true) + ',')

lines.push(protocolRow('METH-QHSE-09', 'QHSE & BPL', 'Gestion des Non-Conformités & BPL', "Isolement physique des lots douteux, arbre des causes (Ishikawa / 5 Pourquoi) et déploiement d'actions correctives immédiates (CAPA).", 'bg-primary', 2, 'Rigueur Absolue', 'science', sqlJson({
  modalTitle: 'Gestion des Non-Conformités & Traçabilité selon les BPL',
  objective: "Système opérationnel de gestion des déviations qualité, isolement immédiat des lots et actions d'endiguement.",
  safety: 'Interdiction stricte de déblocage sans la double signature du Responsable Laboratoire et du Responsable Assurance Qualité.',
  rows: [
    { icon: 'report_problem', label: 'Procédure :', value: 'Fiche d’incident qualité, consigne immédiate de blocage informatique et logistique.' },
    { icon: 'rule', label: 'Critère :', value: 'Réaction en moins de 15 minutes ; clôture documentée de l’action sous 24 heures.' },
    { icon: 'assignment_turned_in', label: 'Impact :', value: "Éradication des risques de rappel produit et préservation de l'image de marque de l'usine." }
  ],
  steps: [
    "Dès qu'un résultat sort de la zone de garde : déclenchement immédiat de la contre-analyse sur échantillon jumeau.",
    'Si la non-conformité est confirmée : émission immédiate de l’avis de blocage avec pose du ruban "LOT CONSIGNÉ - ANALYSE EN COURS".',
    'Alerte transmise en temps réel au chef de chaîne et au responsable qualité de l’usine.',
    'Animation de la réunion d’investigation avec le diagramme d’Ishikawa (5M).',
    'Suivi du plan d’action CAPA et validation des critères avant levée formelle de la consigne.'
  ]
}), 15, true) + ',')

lines.push(protocolRow('METH-BIO-10', 'Microscopie', 'Viabilité Levurienne & Comptage Thoma', 'Évaluation de la viabilité des levures de fermentation au bleu de méthylène et dénombrement cellulaire sous microscope 1000x.', 'bg-secondary', 2, 'Contrôle Fermentaire', 'science', sqlJson({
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
}), 16, true) + ',')

lines.push(protocolRow('METH-COND-11', 'Conditionnement', 'Étanchéité Capsules & Sertissage Ligne', 'Contrôle mécanique des têtes de sertissage et test de tenue à la surpression pour bouteilles verre et boîtes boisson.', 'bg-primary', 2, 'Contrôle Emballage', 'science', sqlJson({
  modalTitle: 'Contrôle de Sertissage & Test de Tenue à la Pression',
  objective: "Vérifier l'herméticité mécanique des fermetures sur les lignes d'embouteillage haute cadence.",
  safety: "Port des lunettes de protection obligatoire lors des essais destructifs d'éclatement.",
  rows: [
    { icon: 'build', label: 'Appareillage :', value: 'Banc de tenue à la pression (SecureSeal), projecteur de profil de serti, pied à coulisse numérique.' },
    { icon: 'rule', label: 'Critère :', value: 'Aucune fuite à 8–10 bars ; recouvrement du crochet de serti ≥ 45%.' },
    { icon: 'shield', label: 'Impact :', value: 'Prévention des micro-fuites, maintien du CO₂ et intégrité logistique jusqu’au consommateur.' }
  ],
  steps: [
    'Prélèvement systématique sur chaque tête de sertisseuse/capsuleuse à chaque démarrage et changement de lot.',
    'Immersion en cuve transparente sous pression croissante jusqu’au seuil réglementaire.',
    'Mesure dimensionnelle des épaisseurs, hauteurs et profondeurs de cuvette sur coupe transversale.',
    'Consignation immédiate et réglage mécanique si une tête approche la limite de tolérance.'
  ]
}), 17, true) + ',')

lines.push(protocolRow('METH-CIP-12', 'Hygiène Ligne', 'Validation Eaux de Rinçage & Acide Peracétique', "Vérification rapide de l'élimination complète des désinfectants oxydants et tensioactifs avant reprise de soutirage.", 'bg-secondary', 2, 'Libération Ligne', 'science', sqlJson({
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
}), 18, true) + ',')

function instrumentRow(badge, title, desc, color, col, footer, icon, order, pub) {
  return valuesRow([
    'v_profile_id', sqlString('instrument'), sqlString('metrology'), 'NULL',
    sqlString(badge), sqlString(title), sqlString(desc), sqlString(''), 'NULL', sqlString(color), String(col),
    sqlString(footer), sqlString(''), sqlString(''), sqlString(icon), sqlJson({}), String(order), pub ? 'true' : 'false'
  ])
}

lines.push(instrumentRow('UV-VIS Spectro', 'Spectrophotomètre UV-Vis', 'Dosage colorimétrique de l\'amertume EBU, des polyphénols totaux et de l\'indice de couleur EBC.', 'bg-primary', 1, '', 'biotech', 19, true) + ',')
lines.push(instrumentRow('±0.01 °Brix', 'Réfractomètres & pH-Mètres', 'Contrôle strict des extraits primitifs, sucres résiduels des jus et sodas, et tampon pH.', 'bg-secondary', 1, '', 'science', 20, true) + ',')
lines.push(instrumentRow('1000x Immersion', 'Microscope Trinoculaire', 'Dénombrement cellulaire sur cellule de Thoma, viabilité au bleu de méthylène et morphologie bactérienne.', 'bg-primary', 2, '', 'science', 21, true) + ',')
lines.push(instrumentRow('Barométrie', 'Analyseurs CO₂ / O₂ Anton Paar', "Carbodoseur automatisé assurant la régularité gazeuse et l'absence d'air parasite sur bouteilles et canettes.", 'bg-secondary', 2, '', 'science', 22, true))
lines.push('  ON CONFLICT (profile_id, skill_type, title) DO NOTHING;')
lines.push('')

// ─── PROJETS ───
lines.push('  -- 6. PROJETS (depuis les cartes statiques d’InnovationsView.vue)')
lines.push('  INSERT INTO public.projects (profile_id, slug, code, category, pillar_label, title, subtitle, summary, description, image_url, live_url, repo_url, icon, tags, metrics, status_badge, is_featured, display_order, is_published) VALUES')

function projectRow(slug, code, category, pillar, title, subtitle, summary, desc, icon, tags, metrics, featured, order, pub) {
  return valuesRow([
    'v_profile_id', sqlString(slug), sqlString(code), sqlString(category), sqlString(pillar),
    sqlString(title), sqlString(subtitle), sqlString(summary), sqlString(desc),
    "''", "''", "''", sqlString(icon), sqlArray(tags), sqlJson(metrics || {}), sqlString(''),
    featured ? 'true' : 'false', String(order), pub ? 'true' : 'false'
  ])
}

lines.push(projectRow('blogger-vulgarisateur-scientifique', '', 'digital_design', 'Veille R&D & Éditorial', 'Blogger & Vulgarisateur Scientifique', 'Veille R&D & Éditorial', "Passionné par l’impact des biotechnologies alimentaires et des nouvelles techniques de conservation, Jean Yves rédige et partage des analyses critiques sur les transformations industrielles, la sécurité alimentaire en Afrique de l’Ouest et les percées agro-chimiques.", "Passionné par l’impact des biotechnologies alimentaires et des nouvelles techniques de conservation, Jean Yves rédige et partage des analyses critiques sur les transformations industrielles, la sécurité alimentaire en Afrique de l’Ouest et les percées agro-chimiques.", 'edit_note', ['Bioprocédés', 'Sécurité Sanitaire', 'Agritech'], {}, false, 1, true) + ',')
lines.push(projectRow('adobe-photoshop-identite-visuelle', '', 'digital_design', 'Création Visuelle', 'Adobe Photoshop & Identité Visuelle', 'Création Visuelle', 'Certifié et expérimenté dans l’utilisation de la suite Adobe, notamment Photoshop. Conception d’affiches scientifiques, de présentations corporatives haute-résolution, de packaging prototypes et de supports institutionnels équilibrant rigueur et esthétique moderne.', 'Certifié et expérimenté dans l’utilisation de la suite Adobe, notamment Photoshop. Conception d’affiches scientifiques, de présentations corporatives haute-résolution, de packaging prototypes et de supports institutionnels équilibrant rigueur et esthétique moderne.', 'palette', ['Adobe Photoshop', 'Chartes Graphiques', 'Infographies R&D'], {}, false, 2, true) + ',')
lines.push(projectRow('ia-generative-prompt-engineering', '', 'ai_automation', 'Intelligence Artificielle', 'IA Générative & Prompt Engineering', 'Intelligence Artificielle', "Maîtrise opérationnelle des LLM (ChatGPT, Claude) appliqués aux flux de travail industriels : rédaction automatisée de comptes-rendus de contrôle qualité, génération de requêtes analytiques, optimisation des recherches documentaires et formalisation des protocoles HACCP.", "Maîtrise opérationnelle des LLM (ChatGPT, Claude) appliqués aux flux de travail industriels : rédaction automatisée de comptes-rendus de contrôle qualité, génération de requêtes analytiques, optimisation des recherches documentaires et formalisation des protocoles HACCP.", 'psychology', ['ChatGPT Expert', 'Prompts Complexes', 'Automatisation'], {}, false, 3, true) + ',')
lines.push(projectRow('analyse-technique-order-flow', '', 'fintech_web3', 'Analyse Technique & Order-Flow', 'Analyse Technique & Order-Flow', 'Binance Markets • Stratégie Trend Following & Risk Control', 'Analyse technique appliquée aux marchés crypto avec gestion rigoureuse du risque, order-flow et ratio risque/récompense calibré 1:3.', 'Analyse technique appliquée aux marchés crypto avec gestion rigoureuse du risque, order-flow et ratio risque/récompense calibré 1:3.', 'candlestick_chart', ['BTC/USDT', 'ETH/USDT', 'Volatilité Maîtrisée', 'Stop Loss Systématique'], { 'Plateforme Clé': 'Binance', 'Mentor Web3': 'Hasheur', 'Discipline': 'Risk Mgmt' }, false, 4, true) + ',')
lines.push(projectRow('formation-crypto-hasheur', '', 'fintech_web3', 'Formation Crypto • Hasheur', 'Formation Crypto avec Hasheur', 'Proof of Work / Proof of Stake • Tokénomie', "Acquisition approfondie des fondamentaux des registres distribués, consensus Proof of Work / Proof of Stake, tokénomie et cycles de marché sous la pédagogie de la référence francophone Hasheur.", "Acquisition approfondie des fondamentaux des registres distribués, consensus Proof of Work / Proof of Stake, tokénomie et cycles de marché sous la pédagogie de la référence francophone Hasheur.", 'currency_bitcoin', [], {}, false, 5, true) + ',')
lines.push(projectRow('sensibilisation-white-hat-hacking-ethique', '', 'cybersecurity', 'Cybersécurité • White Hat (Amateur Éthique)', 'Sensibilisation White Hat (Hacking Éthique)', 'Hygiène informatique • Données sensibles de laboratoire', "Sensibilisation aux vecteurs d’attaque numériques, hygiène des clés privées, détection d’ingénierie sociale et sécurité des données sensibles de production ou de laboratoire.", "Sensibilisation aux vecteurs d’attaque numériques, hygiène des clés privées, détection d’ingénierie sociale et sécurité des données sensibles de production ou de laboratoire.", 'security', [], {}, false, 6, true))
lines.push('  ON CONFLICT (slug) DO NOTHING;')
lines.push('')
lines.push('END $$;')
lines.push('')
lines.push('-- ============================================================================')
lines.push('-- FIN DU SCRIPT')
lines.push('-- ============================================================================')

writeFileSync('scripts/init-data.sql', lines.join('\n'))
console.log('[GEN] Script SQL généré : scripts/init-data.sql')
console.log(`[GEN] ${lines.length} lignes`)
