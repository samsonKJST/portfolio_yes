import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'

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

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const env = loadEnv()
const supabaseUrl = env.VITE_SUPABASE_URL
const supabaseKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('[SYNC] Variables Supabase manquantes dans .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
})

// Projets extraits fidèlement des cartes statiques d'InnovationsView.vue
// Aucun champ fictif n'est ajouté pour compléter les champs obligatoires.
const missingProjects = [
  {
    title: 'Blogger & Vulgarisateur Scientifique',
    subtitle: 'Veille R&D & Éditorial',
    summary:
      'Passionné par l\'impact des biotechnologies alimentaires et des nouvelles techniques de conservation, Jean Yves rédige et partage des analyses critiques sur les transformations industrielles, la sécurité alimentaire en Afrique de l\'Ouest et les percées agro-chimiques.',
    description:
      'Passionné par l\'impact des biotechnologies alimentaires et des nouvelles techniques de conservation, Jean Yves rédige et partage des analyses critiques sur les transformations industrielles, la sécurité alimentaire en Afrique de l\'Ouest et les percées agro-chimiques.',
    category: 'digital_design',
    pillar_label: 'Veille R&D & Éditorial',
    icon: 'edit_note',
    tags: ['Bioprocédés', 'Sécurité Sanitaire', 'Agritech'],
    metrics: {},
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 1
  },
  {
    title: 'Adobe Photoshop & Identité Visuelle',
    subtitle: 'Création Visuelle',
    summary:
      'Certifié et expérimenté dans l\'utilisation de la suite Adobe, notamment Photoshop. Conception d\'affiches scientifiques, de présentations corporatives haute-résolution, de packaging prototypes et de supports institutionnels équilibrant rigueur et esthétique moderne.',
    description:
      'Certifié et expérimenté dans l\'utilisation de la suite Adobe, notamment Photoshop. Conception d\'affiches scientifiques, de présentations corporatives haute-résolution, de packaging prototypes et de supports institutionnels équilibrant rigueur et esthétique moderne.',
    category: 'digital_design',
    pillar_label: 'Création Visuelle',
    icon: 'palette',
    tags: ['Adobe Photoshop', 'Chartes Graphiques', 'Infographies R&D'],
    metrics: {},
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 2
  },
  {
    title: 'IA Générative & Prompt Engineering',
    subtitle: 'Intelligence Artificielle',
    summary:
      'Maîtrise opérationnelle des LLM (ChatGPT, Claude) appliqués aux flux de travail industriels : rédaction automatisée de comptes-rendus de contrôle qualité, génération de requêtes analytiques, optimisation des recherches documentaires et formalisation de protocoles HACCP.',
    description:
      'Maîtrise opérationnelle des LLM (ChatGPT, Claude) appliqués aux flux de travail industriels : rédaction automatisée de comptes-rendus de contrôle qualité, génération de requêtes analytiques, optimisation des recherches documentaires et formalisation de protocoles HACCP.',
    category: 'ai_automation',
    pillar_label: 'Intelligence Artificielle',
    icon: 'psychology',
    tags: ['ChatGPT Expert', 'Prompts Complexes', 'Automatisation'],
    metrics: {},
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 3
  },
  {
    title: 'Analyse Technique & Order-Flow',
    subtitle: 'Binance Markets • Stratégie Trend Following & Risk Control',
    summary:
      'Analyse technique appliquée aux marchés crypto avec gestion rigoureuse du risque, order-flow et ratio risque/récompense calibré 1:3.',
    description:
      'Analyse technique appliquée aux marchés crypto avec gestion rigoureuse du risque, order-flow et ratio risque/récompense calibré 1:3.',
    category: 'fintech_web3',
    pillar_label: 'Analyse Technique & Order-Flow',
    icon: 'candlestick_chart',
    tags: ['BTC/USDT', 'ETH/USDT', 'Volatilité Maîtrisée', 'Stop Loss Systématique'],
    metrics: {
      'Plateforme Clé': 'Binance',
      'Mentor Web3': 'Hasheur',
      'Discipline': 'Risk Mgmt'
    },
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 4
  },
  {
    title: 'Formation Crypto avec Hasheur',
    subtitle: 'Proof of Work / Proof of Stake • Tokénomie',
    summary:
      'Acquisition approfondie des fondamentaux des registres distribués, consensus Proof of Work / Proof of Stake, tokénomie et cycles de marché sous la pédagogie de la référence francophone Hasheur.',
    description:
      'Acquisition approfondie des fondamentaux des registres distribués, consensus Proof of Work / Proof of Stake, tokénomie et cycles de marché sous la pédagogie de la référence francophone Hasheur.',
    category: 'fintech_web3',
    pillar_label: 'Formation Crypto • Hasheur',
    icon: 'currency_bitcoin',
    tags: [],
    metrics: {},
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 5
  },
  {
    title: 'Sensibilisation White Hat (Hacking Éthique)',
    subtitle: 'Hygiène informatique • Données sensibles de laboratoire',
    summary:
      'Sensibilisation aux vecteurs d\'attaque numériques, hygiène des clés privées, détection d\'ingénierie sociale et sécurité des données sensibles de production ou de laboratoire.',
    description:
      'Sensibilisation aux vecteurs d\'attaque numériques, hygiène des clés privées, détection d\'ingénierie sociale et sécurité des données sensibles de production ou de laboratoire.',
    category: 'cybersecurity',
    pillar_label: 'Cybersécurité • White Hat (Amateur Éthique)',
    icon: 'security',
    tags: [],
    metrics: {},
    status_badge: '',
    live_url: '',
    repo_url: '',
    image_url: '',
    is_featured: false,
    display_order: 6
  }
]

async function main() {
  console.log('[SYNC] Démarrage de la synchronisation des projets manquants...')

  // 1. Récupérer l'ID du profil existant
  const { data: profiles, error: profileErr } = await supabase
    .from('profiles')
    .select('id')
    .eq('is_published', true)
    .limit(1)

  if (profileErr) {
    console.error('[SYNC] Erreur lors de la récupération du profil :', profileErr.message)
    process.exit(1)
  }

  if (!profiles || profiles.length === 0) {
    console.error('[SYNC] Aucun profil publié trouvé dans Supabase. Impossible d\'insérer des projets.')
    process.exit(1)
  }

  const profileId = profiles[0].id
  console.log(`[SYNC] Profil trouvé : ${profileId}`)

  // 2. Vérifier quels projets existent déjà (par slug)
  const existingSlugs = new Set()
  const { data: existingProjects, error: existingErr } = await supabase
    .from('projects')
    .select('slug, title')

  if (existingErr) {
    console.error('[SYNC] Erreur lors de la vérification des projets existants :', existingErr.message)
    process.exit(1)
  }

  if (existingProjects) {
    for (const p of existingProjects) {
      existingSlugs.add(p.slug)
    }
    console.log(`[SYNC] ${existingProjects.length} projet(s) déjà présent(s) en base.`)
  }

  // 3. Insérer uniquement les projets manquants
  let inserted = 0
  let skipped = 0

  for (const proj of missingProjects) {
    const slug = slugify(proj.title)

    if (existingSlugs.has(slug)) {
      console.log(`[SYNC] Ignoré (déjà présent) : ${proj.title}`)
      skipped++
      continue
    }

    const payload = {
      profile_id: profileId,
      slug,
      code: '',
      category: proj.category,
      pillar_label: proj.pillar_label,
      title: proj.title,
      subtitle: proj.subtitle,
      summary: proj.summary,
      description: proj.description,
      image_url: proj.image_url,
      live_url: proj.live_url,
      repo_url: proj.repo_url,
      icon: proj.icon,
      tags: proj.tags,
      metrics: proj.metrics,
      status_badge: proj.status_badge,
      is_featured: proj.is_featured,
      display_order: proj.display_order,
      is_published: true
    }

    const { error } = await supabase.from('projects').insert([payload])
    if (error) {
      console.error(`[SYNC] Erreur lors de l'insertion de "${proj.title}" :`, error.message)
    } else {
      console.log(`[SYNC] Inséré : ${proj.title}`)
      inserted++
    }
  }

  // 4. Vérification finale
  const { data: finalProjects, error: finalErr } = await supabase
    .from('projects')
    .select('id, slug, title, category, is_published, display_order')
    .order('display_order', { ascending: true })

  if (finalErr) {
    console.error('[SYNC] Erreur lors de la vérification finale :', finalErr.message)
    process.exit(1)
  }

  console.log('\n=== RAPPORT DE SYNCHRONISATION ===')
  console.log(`Projets insérés : ${inserted}`)
  console.log(`Projets ignorés (déjà présents) : ${skipped}`)
  console.log(`Total projets en base : ${finalProjects ? finalProjects.length : 0}`)
  console.log('\nListe des projets :')
  if (finalProjects) {
    for (const p of finalProjects) {
      console.log(`  - ${p.title} (${p.category}) — publié: ${p.is_published} — ordre: ${p.display_order}`)
    }
  }
  console.log('=================================\n')

  console.log('[SYNC] Synchronisation terminée.')
}

main().catch((err) => {
  console.error('[SYNC] Erreur fatale :', err)
  process.exit(1)
})
