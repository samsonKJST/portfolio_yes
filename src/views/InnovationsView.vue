<script setup>
import { reactive, ref } from 'vue'
import { profileInfo, certificationsList } from '../data/portfolioData'

const contactForm = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  subject: 'recrutement',
  message: ''
})

const submitting = ref(false)
const submitted = ref(false)

function handleFormSubmit() {
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    submitted.value = true
  }, 450)
}

function resetForm() {
  contactForm.name = ''
  contactForm.company = ''
  contactForm.email = ''
  contactForm.phone = ''
  contactForm.subject = 'recrutement'
  contactForm.message = ''
  submitted.value = false
}
</script>

<template>
  <div class="flex flex-col w-full">
    <!-- SECTION HERO / BANNER DE SYNTHÈSE HYBRIDE -->
    <section class="relative w-full overflow-hidden bg-surface-container-low py-space-2xl px-margin-mobile md:px-margin">
      <div class="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-space-xl">
        <div class="flex-1 space-y-space-md">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider shadow-sm">
            <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            Convergence Agro • Biotech • Digital • FinTech
          </div>
          <h1 class="font-display-lg text-display-md-mobile md:text-display-lg text-primary tracking-tight">
            Innovations, Certifications <br />
            <span class="text-secondary">&amp; Écosystème Digital</span>
          </h1>
          <p class="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            Au-delà des paillasses de laboratoire et de l’analyse physico-chimique certifiée, découvrez le profil
            polyvalent de <strong>{{ profileInfo.fullName }}</strong> : vulgarisateur technologique, designer graphique,
            analyste financier Web3 et praticien en IA générative appliquée.
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-md">
            <div class="p-space-md bg-surface-container-lowest rounded-xl shadow-sm">
              <span class="font-label-sm text-label-sm text-outline uppercase">Veille &amp; Blog</span>
              <div class="font-headline-md text-headline-md text-primary mt-1 tabular-nums">20+ Art.</div>
              <p class="font-code-metric text-code-metric text-secondary mt-0.5">Vulgarisation R&amp;D</p>
            </div>
            <div class="p-space-md bg-surface-container-lowest rounded-xl shadow-sm">
              <span class="font-label-sm text-label-sm text-outline uppercase">Design Numérique</span>
              <div class="font-headline-md text-headline-md text-primary mt-1">Photoshop</div>
              <p class="font-code-metric text-code-metric text-secondary mt-0.5">Visuels &amp; Branding</p>
            </div>
            <div class="p-space-md bg-surface-container-lowest rounded-xl shadow-sm">
              <span class="font-label-sm text-label-sm text-outline uppercase">Marchés &amp; Web3</span>
              <div class="font-headline-md text-headline-md text-primary mt-1">Binance</div>
              <p class="font-code-metric text-code-metric text-secondary mt-0.5">Hasheur Crypto</p>
            </div>
            <div class="p-space-md bg-surface-container-lowest rounded-xl shadow-sm">
              <span class="font-label-sm text-label-sm text-outline uppercase">Sécurité Info</span>
              <div class="font-headline-md text-headline-md text-primary mt-1">White Hat</div>
              <p class="font-code-metric text-code-metric text-secondary mt-0.5">Éthique &amp; Hygiène</p>
            </div>
          </div>
        </div>

        <!-- Quick Identity Mini-Card -->
        <div class="w-full lg:w-96 p-space-lg bg-surface-container-lowest rounded-xl shadow-md flex flex-col gap-space-md shrink-0 border border-outline-variant/30">
          <div class="flex items-center gap-space-md">
            <img
              :alt="profileInfo.fullName"
              class="w-16 h-16 rounded-xl object-cover ring-2 ring-secondary shadow-sm"
              :src="profileInfo.portraitUrl"
            />
            <div class="flex flex-col">
              <span class="font-headline-sm text-headline-sm text-primary">D. M. Jean Yves</span>
              <span class="font-label-sm text-label-sm text-secondary font-semibold">
                BTS IACC • Technologue Hybride
              </span>
              <span class="font-code-metric text-code-metric text-on-surface-variant flex items-center gap-1 mt-1">
                <span class="material-symbols-outlined text-[14px] text-secondary">verified</span>
                Profil Certifié
              </span>
            </div>
          </div>

          <div class="p-space-sm bg-surface-container-low rounded-lg space-y-1">
            <div class="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
              <span>Rigueur Scientifique</span>
              <span class="font-code-metric text-code-metric font-bold text-primary tabular-nums">100%</span>
            </div>
            <div class="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div class="h-full bg-secondary w-full"></div>
            </div>
          </div>

          <div class="p-space-sm bg-surface-container-low rounded-lg space-y-1">
            <div class="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
              <span>Agilité Digitale &amp; IA</span>
              <span class="font-code-metric text-code-metric font-bold text-primary tabular-nums">92%</span>
            </div>
            <div class="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div class="h-full bg-secondary w-[92%]"></div>
            </div>
          </div>

          <a
            class="w-full text-center py-2.5 px-4 bg-primary hover:bg-primary-container text-on-primary rounded-lg font-label-md text-label-md transition-all shadow-sm flex items-center justify-center gap-2"
            href="#contact-section"
          >
            <span class="material-symbols-outlined text-[16px]">send</span>
            <span>Entrer en contact direct</span>
          </a>
        </div>
      </div>
    </section>

    <!-- PÔLE 1: DIGITAL, BLOGGING & PROMPT IA -->
    <section class="max-w-7xl mx-auto w-full px-margin-mobile md:px-margin py-space-2xl space-y-space-xl">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div>
          <div class="flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
            <span class="material-symbols-outlined text-[18px]">terminal</span>
            Pôle Digital • Veille &amp; Création
          </div>
          <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight mt-1">
            Blogging Scientifique, Design &amp; Ingénierie de Prompts
          </h2>
        </div>
        <p class="font-body-sm text-body-sm text-on-surface-variant max-w-md">
          Une capacité démontrée à traduire des mécanismes moléculaires complexes en synthèses accessibles, tout en
          concevant des interfaces et supports graphiques percutants.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
        <!-- Card 1 -->
        <div class="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-md border border-outline-variant/30">
          <div class="space-y-space-sm">
            <div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
              <span class="material-symbols-outlined text-[26px]">edit_note</span>
            </div>
            <span class="font-label-sm text-label-sm uppercase text-secondary font-semibold block">
              Veille R&amp;D &amp; Éditorial
            </span>
            <h3 class="font-headline-sm text-headline-sm text-primary">Blogger &amp; Vulgarisateur Scientifique</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Passionné par l’impact des biotechnologies alimentaires et des nouvelles techniques de conservation, Jean
              Yves rédige et partage des analyses critiques sur les transformations industrielles, la sécurité
              alimentaire en Afrique de l'Ouest et les percées agro-chimiques.
            </p>
            <div class="pt-2 flex flex-wrap gap-1.5">
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Bioprocédés
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Sécurité Sanitaire
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Agritech
              </span>
            </div>
          </div>
          <div class="p-space-sm bg-surface-container-low rounded-lg flex items-center gap-2 text-on-surface-variant font-code-metric text-code-metric">
            <span class="material-symbols-outlined text-[16px] text-secondary">feed</span>
            <span>Articles publiés sur plateformes &amp; réseaux</span>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-md border border-outline-variant/30">
          <div class="space-y-space-sm">
            <div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
              <span class="material-symbols-outlined text-[26px]">palette</span>
            </div>
            <span class="font-label-sm text-label-sm uppercase text-secondary font-semibold block">
              Création Visuelle
            </span>
            <h3 class="font-headline-sm text-headline-sm text-primary">Adobe Photoshop &amp; Identité Visuelle</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Certifié et expérimenté dans l'utilisation de la suite Adobe, notamment <strong>Photoshop</strong>.
              Conception d'affiches scientifiques, de présentations corporatives haute-résolution, de packaging
              prototypes et de supports institutionnels équilibrant rigueur et esthétique moderne.
            </p>
            <div class="pt-2 flex flex-wrap gap-1.5">
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Adobe Photoshop
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Chartes Graphiques
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Infographies R&amp;D
              </span>
            </div>
          </div>
          <div class="p-space-sm bg-surface-container-low rounded-lg flex items-center gap-2 text-on-surface-variant font-code-metric text-code-metric">
            <span class="material-symbols-outlined text-[16px] text-secondary">verified</span>
            <span>Formation Certifiée Photoshop acquise</span>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-md border border-outline-variant/30">
          <div class="space-y-space-sm">
            <div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
              <span class="material-symbols-outlined text-[26px]">psychology</span>
            </div>
            <span class="font-label-sm text-label-sm uppercase text-secondary font-semibold block">
              Intelligence Artificielle
            </span>
            <h3 class="font-headline-sm text-headline-sm text-primary">IA Générative &amp; Prompt Engineering</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Maîtrise opérationnelle des LLM (ChatGPT, Claude) appliqués aux flux de travail industriels : rédaction
              automatisée de comptes-rendus de contrôle qualité, génération de requêtes analytiques, optimisation des
              recherches documentaires et formalisation de protocoles HACCP.
            </p>
            <div class="pt-2 flex flex-wrap gap-1.5">
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                ChatGPT Expert
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Prompts Complexes
              </span>
              <span class="px-2.5 py-1 rounded bg-surface-container text-on-surface font-code-metric text-code-metric">
                Automatisation
              </span>
            </div>
          </div>
          <div class="p-space-sm bg-surface-container-low rounded-lg flex items-center gap-2 text-on-surface-variant font-code-metric text-code-metric">
            <span class="material-symbols-outlined text-[16px] text-secondary">smart_toy</span>
            <span>Certification IA (ChatGPT) validée</span>
          </div>
        </div>
      </div>
    </section>

    <!-- PÔLE 2: MARCHÉS FINANCIERS & TRADING -->
    <section class="w-full bg-surface-container-low py-space-2xl px-margin-mobile md:px-margin">
      <div class="max-w-7xl mx-auto space-y-space-xl">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <div class="flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
              <span class="material-symbols-outlined text-[18px]">query_stats</span>
              Pôle Finance Quantitative • Web3
            </div>
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight mt-1">
              Analyse Financière, Trading &amp; Écosystème Crypto
            </h2>
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            La précision acquise en chimie analytique transposée avec rigueur sur les marchés volatils : gestion stricte
            du risque, analyse technique méthodique et compréhension fine de la Blockchain.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
          <div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-lg md:p-space-xl shadow-sm flex flex-col justify-between space-y-space-md border border-outline-variant/30">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary font-headline-sm">
                  <span class="material-symbols-outlined">candlestick_chart</span>
                </div>
                <div>
                  <h3 class="font-headline-sm text-headline-sm text-primary">Analyse Technique &amp; Order-Flow</h3>
                  <p class="font-code-metric text-code-metric text-on-surface-variant">
                    Binance Markets • Stratégie Trend Following &amp; Risk Control
                  </p>
                </div>
              </div>
              <span class="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-code-metric text-code-metric font-semibold tabular-nums">
                R/R Calibré 1:3
              </span>
            </div>

            <div class="w-full h-56 bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between relative overflow-hidden">
              <div class="flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-code-metric text-code-metric">
                <span class="flex items-center gap-1">
                  <span class="w-2 h-2 rounded-full bg-secondary"></span>
                  BTC/USDT • ETH/USDT
                </span>
                <span class="text-secondary font-bold">Volatilité Maîtrisée (Stop Loss Systématique)</span>
              </div>
              <svg class="w-full h-32 text-secondary" fill="none" preserveAspectRatio="none" viewBox="0 0 600 120">
                <line stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.1" x1="0" x2="600" y1="30" y2="30" />
                <line stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.1" x1="0" x2="600" y1="60" y2="60" />
                <line stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.1" x1="0" x2="600" y1="90" y2="90" />
                <path d="M0,90 Q80,85 140,65 T280,50 T400,25 T500,45 T600,15 L600,120 L0,120 Z" fill="currentColor" fill-opacity="0.08" />
                <path d="M0,90 Q80,85 140,65 T280,50 T400,25 T500,45 T600,15" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" />
                <circle cx="140" cy="65" fill="currentColor" r="4" />
                <circle cx="280" cy="50" fill="currentColor" r="4" />
                <circle cx="400" cy="25" fill="currentColor" r="4" />
                <circle cx="600" cy="15" fill="currentColor" r="5" />
              </svg>
              <div class="flex items-center justify-between font-code-metric text-code-metric text-on-surface-variant">
                <span>Formation Binance Avancée</span>
                <span class="text-primary font-bold">Ratio Sharpe Optimisé</span>
                <span>Hasheur Academy</span>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-space-sm">
              <div class="p-space-sm bg-surface-container-low rounded-lg text-center">
                <span class="font-label-sm text-label-sm text-outline">Plateforme Clé</span>
                <p class="font-headline-sm text-headline-sm text-primary">Binance</p>
              </div>
              <div class="p-space-sm bg-surface-container-low rounded-lg text-center">
                <span class="font-label-sm text-label-sm text-outline">Mentor Web3</span>
                <p class="font-headline-sm text-headline-sm text-primary">Hasheur</p>
              </div>
              <div class="p-space-sm bg-surface-container-low rounded-lg text-center">
                <span class="font-label-sm text-label-sm text-outline">Discipline</span>
                <p class="font-headline-sm text-headline-sm text-secondary">Risk Mgmt</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 flex flex-col justify-between gap-space-md">
            <div class="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm space-y-space-sm border border-outline-variant/30">
              <div class="flex items-center gap-2 text-secondary font-headline-sm text-headline-sm">
                <span class="material-symbols-outlined">currency_bitcoin</span>
                Formation Crypto • Hasheur
              </div>
              <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Acquisition approfondie des fondamentaux des registres distribués, consensus Proof of Work / Proof of
                Stake, tokénomie et cycles de marché sous la pédagogie de la référence francophone Hasheur.
              </p>
            </div>

            <div class="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm space-y-space-sm border border-outline-variant/30">
              <div class="flex items-center gap-2 text-secondary font-headline-sm text-headline-sm">
                <span class="material-symbols-outlined">security</span>
                Cybersécurité • White Hat (Amateur Éthique)
              </div>
              <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Sensibilisation aux vecteurs d'attaque numériques, hygiène des clés privées, détection d'ingénierie
                sociale et sécurité des données sensibles de production ou de laboratoire.
              </p>
            </div>

            <div class="p-space-lg bg-primary text-on-primary rounded-xl shadow-md space-y-2">
              <span class="font-label-sm text-label-sm text-secondary-fixed uppercase font-bold tracking-wider">
                Synergie Industrielle
              </span>
              <p class="font-body-sm text-body-sm text-surface-container-high">
                « L'esprit du trader quantitatif apporte au laboratoire une vigilance sans faille face aux anomalies de
                séries temporelles et aux déviations de procédés continus. »
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PÔLE 3: CERTIFICATIONS & FORMATIONS SPÉCIALISÉES -->
    <section
      id="certifications"
      class="max-w-7xl mx-auto w-full px-margin-mobile md:px-margin py-space-2xl space-y-space-xl"
    >
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div>
          <div class="flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
            <span class="material-symbols-outlined text-[18px]">workspace_premium</span>
            Répertoire Officiel • CV Vérifié
          </div>
          <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight mt-1">
            Certifications &amp; Formations Spécialisées
          </h2>
        </div>
        <span class="font-code-metric text-code-metric text-outline">
          SOURCE : DOCUMENTATION ACADÉMIQUE DIOMANDE M. J. YVES
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
        <div
          v-for="cert in certificationsList"
          :key="cert.code"
          class="p-space-xl bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-md border border-outline-variant/30"
        >
          <div class="space-y-space-sm">
            <div class="flex items-center justify-between">
              <span
                class="px-2.5 py-1 rounded font-code-metric text-code-metric font-semibold"
                :class="
                  cert.highlight
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'bg-surface-container text-on-surface'
                "
              >
                {{ cert.code }}
              </span>
              <span class="material-symbols-outlined text-secondary">{{ cert.icon }}</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary">{{ cert.title }}</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{{ cert.description }}</p>
          </div>
          <div class="pt-space-sm border-t border-surface-container flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
            <span class="font-label-sm text-label-sm uppercase text-outline">{{ cert.metaLabel }}</span>
            <span class="font-code-metric text-code-metric text-primary font-bold">{{ cert.metaValue }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- PÔLE 4: SECTION CONTACT DÉTAILLÉE -->
    <section
      id="contact-section"
      class="w-full bg-surface-container-low py-space-2xl px-margin-mobile md:px-margin"
    >
      <div class="max-w-7xl mx-auto space-y-space-xl">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <div class="flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
              <span class="material-symbols-outlined text-[18px]">contact_page</span>
              Connexion • Opportunités &amp; Partenariats
            </div>
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight mt-1">
              Fiche Contact &amp; Entrée en Relation Directe
            </h2>
          </div>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest text-secondary font-code-metric text-code-metric shadow-sm w-fit">
            <span class="w-2 h-2 rounded-full bg-secondary"></span>
            Disponible immédiatement en Côte d'Ivoire &amp; Remote
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          <!-- Coordonnées Officielles -->
          <div class="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-xl shadow-md flex flex-col justify-between space-y-space-lg border border-outline-variant/30">
            <div class="space-y-space-md">
              <div class="flex items-center gap-space-md">
                <img
                  :alt="`${profileInfo.fullName} - Photo Officielle`"
                  class="w-20 h-20 rounded-xl object-cover ring-4 ring-secondary/20 shadow-sm"
                  :src="profileInfo.portraitUrl"
                />
                <div>
                  <h3 class="font-headline-md text-headline-md text-primary">Diomande Massa J. Yves</h3>
                  <p class="font-body-sm text-body-sm text-secondary font-semibold">
                    21 ans • Technologue Agro &amp; Analyste
                  </p>
                  <p class="font-code-metric text-code-metric text-on-surface-variant">
                    Célibataire sans enfants • Mobile
                  </p>
                </div>
              </div>

              <div class="space-y-space-sm pt-2">
                <a
                  class="p-space-sm bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
                  href="tel:+2250503392042"
                >
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-secondary">phone_iphone</span>
                    <span class="font-body-md text-body-md text-primary font-medium tabular-nums">
                      {{ profileInfo.phonePrimary }}
                    </span>
                  </div>
                  <span class="font-label-sm text-label-sm uppercase text-secondary">Principal / WA</span>
                </a>

                <a
                  class="p-space-sm bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
                  href="tel:+2250104392303"
                >
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-secondary">call</span>
                    <span class="font-body-md text-body-md text-primary font-medium tabular-nums">
                      {{ profileInfo.phoneSecondary }}
                    </span>
                  </div>
                  <span class="font-label-sm text-label-sm uppercase text-outline">Secondaire</span>
                </a>

                <a
                  class="p-space-sm bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors gap-2"
                  :href="`mailto:${profileInfo.email}`"
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="material-symbols-outlined text-secondary shrink-0">mail</span>
                    <span class="font-body-md text-body-md text-primary font-medium truncate">
                      {{ profileInfo.email }}
                    </span>
                  </div>
                  <span class="font-label-sm text-label-sm uppercase text-outline shrink-0">Email</span>
                </a>

                <div class="p-space-sm bg-surface-container-low rounded-lg space-y-2">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-secondary mt-0.5">location_on</span>
                    <div class="text-body-sm font-body-sm">
                      <p class="font-medium text-primary">Bouaflé (Région de la Marahoué)</p>
                      <p class="text-on-surface-variant">Résidence actuelle Solibra / R&amp;D</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 pt-1">
                    <span class="material-symbols-outlined text-outline mt-0.5">home_pin</span>
                    <div class="text-body-sm font-body-sm">
                      <p class="font-medium text-primary">Abobo-Soghefia, Abidjan</p>
                      <p class="text-on-surface-variant">Attachement familial &amp; base académique</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              class="w-full py-3 px-4 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-3"
              :href="profileInfo.linkedinUrl"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span class="material-symbols-outlined text-[20px]">share</span>
              <span>Consulter le Profil LinkedIn Officiel</span>
              <span class="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          </div>

          <!-- Formulaire de contact -->
          <div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-xl shadow-md flex flex-col justify-between border border-outline-variant/30">
            <div>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-1">Envoyer un Message Prioritaire</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                Vous êtes recruteur dans l’agroalimentaire, responsable de laboratoire ou porteur de projet
                technologique ? Laissez un message pour une prise de contact sous 24h.
              </p>

              <div
                v-if="submitted"
                class="p-space-lg bg-secondary-fixed/50 text-on-secondary-fixed rounded-xl space-y-3"
              >
                <div class="flex items-center gap-2 font-headline-sm text-primary">
                  <span class="material-symbols-outlined text-secondary">check_circle</span>
                  <span>Message préparé avec succès !</span>
                </div>
                <p class="font-body-sm text-on-surface-variant">
                  Merci <strong>{{ contactForm.name }}</strong> ! Votre message a bien été enregistré pour
                  <strong>{{ profileInfo.fullName }}</strong>, qui prendra contact rapidement.
                </p>
                <div class="flex flex-wrap gap-2">
                  <a
                    :href="`mailto:${profileInfo.email}?subject=${encodeURIComponent(contactForm.subject)}&body=${encodeURIComponent(contactForm.message)}`"
                    class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md"
                  >
                    <span class="material-symbols-outlined text-[16px]">mail</span>
                    <span>Envoyer via client mail</span>
                  </a>
                  <button
                    type="button"
                    class="px-4 py-2 bg-surface-container text-primary rounded-lg font-label-md text-label-md"
                    @click="resetForm"
                  >
                    Rédiger un autre message
                  </button>
                </div>
              </div>

              <form v-else class="space-y-space-md" @submit.prevent="handleFormSubmit">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div class="space-y-1">
                    <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-name">
                      Nom &amp; Prénom *
                    </label>
                    <input
                      id="inv-name"
                      v-model="contactForm.name"
                      class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all placeholder:text-outline"
                      placeholder="Ex. Dr. Kouamé / Responsable RH"
                      required
                      type="text"
                    />
                  </div>
                  <div class="space-y-1">
                    <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-company">
                      Organisme / Entreprise
                    </label>
                    <input
                      id="inv-company"
                      v-model="contactForm.company"
                      class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all placeholder:text-outline"
                      placeholder="Ex. Groupe Agroalimentaire, Labo R&D"
                      type="text"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div class="space-y-1">
                    <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-email">
                      Adresse Email *
                    </label>
                    <input
                      id="inv-email"
                      v-model="contactForm.email"
                      class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all placeholder:text-outline"
                      placeholder="contact@entreprise.ci"
                      required
                      type="email"
                    />
                  </div>
                  <div class="space-y-1">
                    <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-phone">
                      Numéro Téléphone / WhatsApp
                    </label>
                    <input
                      id="inv-phone"
                      v-model="contactForm.phone"
                      class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all placeholder:text-outline"
                      placeholder="+225 07..."
                      type="tel"
                    />
                  </div>
                </div>

                <div class="space-y-1">
                  <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-subject">
                    Objet de la sollicitation *
                  </label>
                  <select
                    id="inv-subject"
                    v-model="contactForm.subject"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all"
                    required
                  >
                    <option value="recrutement">Recrutement Contrôle Qualité / Laboratoire</option>
                    <option value="rd">Consultance R&amp;D / Agroalimentaire</option>
                    <option value="design">Conception Graphique / Supports Scientifiques</option>
                    <option value="autre">Autre opportunité professionnelle</option>
                  </select>
                </div>

                <div class="space-y-1">
                  <label class="font-label-sm text-label-sm uppercase text-on-surface-variant" for="inv-message">
                    Message détaillé *
                  </label>
                  <textarea
                    id="inv-message"
                    v-model="contactForm.message"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:ring-2 focus:ring-secondary outline-none transition-all placeholder:text-outline"
                    placeholder="Détaillez votre proposition, mission ou question technique..."
                    required
                    rows="4"
                  ></textarea>
                </div>

                <button
                  class="w-full py-3 bg-secondary hover:bg-secondary-container hover:text-on-secondary-container text-on-secondary rounded-lg font-label-lg text-label-lg transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-70"
                  :disabled="submitting"
                  type="submit"
                >
                  <span class="material-symbols-outlined text-[18px]">
                    {{ submitting ? 'progress_activity' : 'send' }}
                  </span>
                  <span>
                    {{ submitting ? 'Préparation en cours...' : 'Transmettre le message à Jean Yves' }}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
