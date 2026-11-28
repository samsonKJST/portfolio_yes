<script setup>
import { reactive, ref } from 'vue'
import {
  profileInfo,
  homeMetrics,
  corePillars,
  academicBackground,
  certificationsList
} from '../data/portfolioData'

defineEmits(['open-cv'])

const heroImgSrc = ref(profileInfo.heroPhotoUrl)

function onHeroImgError() {
  if (heroImgSrc.value !== profileInfo.portraitUrl) {
    heroImgSrc.value = profileInfo.portraitUrl
  }
}

const form = reactive({
  name: '',
  email: '',
  phone: '',
  reason: 'Recrutement Technologue / Contrôle Qualité',
  message: ''
})

const formSubmitted = ref(false)

function handleContactSubmit() {
  formSubmitted.value = true
}

function resetContactForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.reason = 'Recrutement Technologue / Contrôle Qualité'
  form.message = ''
  formSubmitted.value = false
}

const featuredCerts = certificationsList.slice(0, 4)
</script>

<template>
  <div class="flex flex-col w-full">
    <!-- Top Metric Ticker & Clinical Operational Strip -->
    <section class="w-full bg-surface-container-low py-2.5 px-margin-mobile md:px-margin">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-on-surface-variant">
        <div class="flex items-center gap-3">
          <span class="flex h-2 w-2 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          <span class="font-code-metric text-code-metric uppercase tracking-widest text-primary font-semibold">
            STATUT OPÉRATIONNEL : ACTIF EN LABORATOIRE
          </span>
          <span class="hidden sm:inline text-outline-variant font-code-metric text-code-metric">|</span>
          <span class="hidden sm:inline font-code-metric text-code-metric text-secondary font-medium">
            SOLIBRA CI • USINE DE BOUAFLÉ
          </span>
        </div>
        <div class="flex items-center gap-4 font-code-metric text-code-metric">
          <span class="inline-flex items-center gap-1.5 text-on-surface-variant">
            <span class="material-symbols-outlined text-[15px] text-secondary">verified</span>
            HACCP &amp; ISO 22000 CERTIFIED
          </span>
          <span class="hidden md:inline text-outline-variant">/</span>
          <span class="hidden md:inline-flex items-center gap-1 text-primary font-semibold">
            <span class="material-symbols-outlined text-[15px] text-secondary">science</span>
            PHYSICO-CHIMIE &amp; MICROBIO
          </span>
        </div>
      </div>
    </section>

    <!-- Hero Section -->
    <section class="w-full py-space-xl md:py-space-2xl px-margin-mobile md:px-margin relative overflow-hidden">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
        <!-- Left Column -->
        <div class="lg:col-span-7 flex flex-col space-y-space-md z-10">
          <div class="flex flex-wrap items-center gap-2.5">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full shadow-sm">
              <span class="w-2 h-2 rounded-full bg-secondary"></span>
              <span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                Disponible pour Missions &amp; CDD
              </span>
            </div>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest rounded-full shadow-sm text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px] text-primary">location_on</span>
              <span class="font-label-sm text-label-sm">{{ profileInfo.location }}</span>
            </div>
          </div>

          <div class="space-y-space-xs">
            <div class="flex items-center gap-2">
              <span class="font-code-metric text-code-metric tracking-widest text-secondary font-semibold uppercase">
                PROFIL EXPERT • AGROALIMENTAIRE &amp; DIGITAL
              </span>
            </div>
            <h1 class="font-display-lg text-display-md-mobile md:text-display-lg text-primary tracking-tight">
              {{ profileInfo.fullName }}
            </h1>
            <p class="font-headline-md text-headline-sm md:text-headline-md text-secondary leading-snug">
              {{ profileInfo.title }}
            </p>
          </div>

          <p class="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Titulaire d'un
            <strong class="text-primary font-semibold">BTS en Industrie Agroalimentaire et Chimie (IACC)</strong>
            et d'un <strong class="text-primary font-semibold">Bac F7 en Biochimie</strong> au Lycée Technique de
            Yopougon. Alliant rigueur scientifique en laboratoire industriel et passion pour le numérique, le design et
            l'innovation de pointe.
          </p>

          <!-- Solibra Endorsement Mini-Card -->
          <div class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm max-w-xl flex items-center justify-between gap-space-md border border-outline-variant/30">
            <div class="flex items-center gap-3">
              <img
                alt="Solibra Logo"
                class="w-12 h-12 rounded-lg object-contain bg-surface-container p-1 shrink-0"
                :src="profileInfo.solibraLogoUrl"
              />
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-headline-sm text-headline-sm text-primary">Poste en cours : Solibra CI</span>
                  <span class="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">
                    Site Bouaflé
                  </span>
                </div>
                <p class="font-body-sm text-body-sm text-on-surface-variant">
                  Analyses physico-chimiques, stabilité microbiologique &amp; conformité brasserie
                </p>
              </div>
            </div>
            <div class="hidden sm:flex flex-col items-end shrink-0">
              <span class="font-code-metric text-code-metric text-secondary font-semibold">STATION LABO</span>
              <span class="font-label-sm text-label-sm text-outline">En cours</span>
            </div>
          </div>

          <!-- CTA Cluster -->
          <div class="flex flex-wrap items-center gap-space-md pt-space-xs">
            <RouterLink
              to="/parcours-experiences"
              class="inline-flex items-center gap-2 px-space-lg py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md group"
            >
              <span>Consulter mes expériences</span>
              <span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </RouterLink>
            <a
              href="#contact"
              class="inline-flex items-center gap-2 px-space-lg py-3 bg-surface-container-lowest hover:bg-surface-container-high text-primary rounded-xl font-label-lg text-label-lg shadow-sm border border-outline-variant/40 transition-all"
            >
              <span class="material-symbols-outlined text-[18px] text-secondary">mail</span>
              <span>Me contacter</span>
            </a>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-space-md py-3 text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors"
              @click="$emit('open-cv')"
            >
              <span class="material-symbols-outlined text-[18px] text-secondary">file_download</span>
              <span>Télécharger CV complet</span>
            </button>
          </div>
        </div>

        <!-- Right Column: Visual Frame -->
        <div class="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div class="relative w-full max-w-md">
            <div
              class="absolute -inset-4 bg-gradient-to-tr from-secondary/15 via-surface-container-highest/40 to-primary-container/10 rounded-2xl filter blur-xl -z-10"
            ></div>
            <div class="bg-surface-container-lowest rounded-2xl p-space-md shadow-xl overflow-hidden relative border border-outline-variant/30">
              <div class="flex items-center justify-between pb-3 text-on-surface-variant font-code-metric text-code-metric">
                <span class="text-secondary font-semibold">ID: DM-2026-LAB</span>
                <div class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>STATUS: VERIFIED BIOPROFILE</span>
                </div>
              </div>

              <div class="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container shadow-inner">
                <img
                  :alt="`Portrait ${profileInfo.fullName}`"
                  class="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                  :src="heroImgSrc"
                  @error="onHeroImgError"
                />
                <div
                  class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/85 via-primary/35 to-transparent flex flex-col justify-end p-space-md text-on-primary"
                >
                  <span class="font-headline-sm text-headline-sm leading-tight">{{ profileInfo.shortName }}</span>
                  <span class="font-body-sm text-body-sm text-surface-container-high opacity-90">
                    Technologue • Qualiticien Agroalimentaire
                  </span>
                </div>
              </div>

              <div class="mt-3 pt-3 flex items-center justify-between text-on-surface-variant">
                <a class="flex items-center gap-2 hover:text-secondary transition-colors" href="tel:+2250503392042">
                  <span class="material-symbols-outlined text-[18px] text-secondary">call</span>
                  <span class="font-code-metric text-code-metric font-medium text-primary tabular-nums">
                    {{ profileInfo.phonePrimary }}
                  </span>
                </a>
                <a
                  class="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary hover:underline font-semibold"
                  :href="profileInfo.linkedinUrl"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                  <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>

            <div
              class="absolute -bottom-6 -left-6 bg-surface-container-lowest rounded-xl p-space-md shadow-lg hidden sm:flex items-center gap-3 border border-outline-variant/30"
            >
              <div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined text-[22px]">biotech</span>
              </div>
              <div>
                <div class="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">100%</div>
                <div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Conformité QHSE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Performance Metrics Section -->
    <section class="w-full py-space-xl px-margin-mobile md:px-margin bg-surface-container-lowest shadow-sm">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          <div
            v-for="metric in homeMetrics"
            :key="metric.code"
            class="bg-surface-container-low rounded-xl p-space-md md:p-space-lg flex flex-col justify-between space-y-space-sm hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between">
              <span class="font-code-metric text-code-metric text-secondary font-semibold">{{ metric.code }}</span>
              <span class="material-symbols-outlined text-[20px] text-secondary">{{ metric.icon }}</span>
            </div>
            <div>
              <div class="font-display-md text-display-md-mobile md:text-display-md text-primary tabular-nums">
                {{ metric.value }}
              </div>
              <p class="font-label-md text-label-md text-primary font-semibold mt-1">{{ metric.label }}</p>
              <p class="font-body-sm text-body-sm text-on-surface-variant">{{ metric.description }}</p>
            </div>
            <div class="w-full bg-surface-container h-1 rounded-full overflow-hidden">
              <div class="bg-secondary h-full rounded-full" :style="{ width: `${metric.progress}%` }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- The 3 Core Pillars Section -->
    <section class="w-full py-space-2xl md:py-space-3xl px-margin-mobile md:px-margin">
      <div class="max-w-7xl mx-auto space-y-space-2xl">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div class="space-y-space-xs max-w-2xl">
            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              ARCHITECTURE DU SAVOIR-FAIRE
            </span>
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">
              Trois Piliers d'Excellence Opérationnelle
            </h2>
            <p class="font-body-md text-body-md text-on-surface-variant">
              Une synergie rare entre la rigueur clinique des industries agroalimentaires et la puissance analytique du
              monde digital contemporain.
            </p>
          </div>
          <div class="font-code-metric text-code-metric text-outline">SYSTÈME MODULAIRE • 01 / 02 / 03</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-space-lg">
          <div
            v-for="(pillar, index) in corePillars"
            :key="pillar.id"
            class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-lg border border-outline-variant/30"
            :class="index === 0 ? 'md:col-span-12 lg:col-span-4' : 'md:col-span-6 lg:col-span-4'"
          >
            <div class="space-y-space-md">
              <div class="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined text-[28px]">{{ pillar.icon }}</span>
              </div>
              <div class="space-y-1">
                <span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                  {{ pillar.id }}
                </span>
                <h3 class="font-headline-sm text-headline-sm text-primary">{{ pillar.title }}</h3>
              </div>
              <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {{ pillar.description }}
              </p>
            </div>
            <div class="space-y-space-sm pt-space-sm">
              <div class="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                {{ pillar.tagsTitle }}
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in pillar.tags"
                  :key="tag"
                  class="px-2.5 py-1 rounded bg-surface-container font-code-metric text-code-metric text-on-surface"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Industrial Experience Spotlight -->
    <section class="w-full py-space-2xl px-margin-mobile md:px-margin bg-surface-container-low" id="experiences">
      <div class="max-w-7xl mx-auto space-y-space-xl">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
              ANCRAGE TERRAIN
            </span>
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">
              Expériences Industrielles Récentes
            </h2>
          </div>
          <div class="flex items-center gap-4">
            <div class="hidden sm:flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-secondary">military_tech</span>
              <span class="font-body-sm text-body-sm text-on-surface-variant">
                Mise en pratique sur lignes de production certifiées
              </span>
            </div>
            <RouterLink
              to="/parcours-experiences"
              class="inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary font-semibold hover:underline"
            >
              <span>Voir le détail complet</span>
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </RouterLink>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          <!-- Solibra CI -->
          <div class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-md transition-shadow space-y-space-md relative overflow-hidden border border-outline-variant/30">
            <div class="flex items-start justify-between gap-space-md">
              <div class="flex items-center gap-3">
                <img
                  alt="Solibra"
                  class="w-14 h-14 rounded-xl object-contain bg-surface-container p-1 shadow-sm shrink-0"
                  :src="profileInfo.solibraLogoUrl"
                />
                <div>
                  <h3 class="font-headline-sm text-headline-sm text-primary">Solibra CI • Usine de Bouaflé</h3>
                  <span class="font-body-sm text-body-sm text-secondary font-semibold">
                    Technologue de Laboratoire (CDD)
                  </span>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold shrink-0">
                En poste
              </span>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant">
              Responsable des contrôles physico-chimiques sur la bière et les boissons gazeuses. Supervision continue des
              paramètres critiques de production (degrés alcooliques, acidité, turbidité, dosage O2/CO2).
            </p>
            <div class="bg-surface-container-low rounded-xl p-space-md space-y-2">
              <div class="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                Missions et Résultats Clés :
              </div>
              <ul class="space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
                <li class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                  <span>Analyse d'échantillons en ligne et validation de mise en conditionnement</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                  <span>Rédaction des bulletins d'analyse et signalement proactif des dérives</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                  <span>Calibrage quotidien des pH-mètres, réfractomètres et spectrophotomètres</span>
                </li>
              </ul>
            </div>
            <div class="flex items-center justify-between text-on-surface-variant pt-2">
              <span class="font-code-metric text-code-metric">LOCALISATION : BOUAFLÉ, CI</span>
              <span class="font-code-metric text-code-metric font-medium text-secondary">CONTRÔLE QUALITÉ TOTAL</span>
            </div>
          </div>

          <!-- Ballo Ivoire Food & NETI -->
          <div class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-md transition-shadow space-y-space-md relative overflow-hidden flex flex-col justify-between border border-outline-variant/30">
            <div class="space-y-space-md">
              <div class="flex items-start justify-between gap-space-md">
                <div class="flex items-center gap-3">
                  <div class="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center text-primary font-headline-md font-bold shrink-0">
                    BF
                  </div>
                  <div>
                    <h3 class="font-headline-sm text-headline-sm text-primary">Ballo Ivoire Food &amp; NETI</h3>
                    <span class="font-body-sm text-body-sm text-secondary font-semibold">
                      Technicien Qualité &amp; Hygiène Agroalimentaire
                    </span>
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface-variant shrink-0">
                  Expérience Référence
                </span>
              </div>
              <p class="font-body-md text-body-md text-on-surface-variant">
                Suivi et contrôle sanitaire des matières premières agricoles, surveillance des étapes de transformation et
                application méthodique des règles d'hygiène strictes en milieu agro-industriel.
              </p>
              <div class="bg-surface-container-low rounded-xl p-space-md space-y-2">
                <div class="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                  Compétences Démontrées :
                </div>
                <ul class="space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
                  <li class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                    <span>Traçabilité des lots et respect rigoureux de la chaîne du froid</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                    <span>Sensibilisation des opérateurs aux bonnes pratiques de fabrication (BPF)</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px] text-secondary shrink-0">check_circle</span>
                    <span>Gestion des non-conformités et proposition d'actions correctives</span>
                  </li>
                </ul>
              </div>
            </div>
            <div class="flex items-center justify-between text-on-surface-variant pt-2">
              <span class="font-code-metric text-code-metric">ZONE INDUSTRIELLE • ABIDJAN</span>
              <span class="font-code-metric text-code-metric font-medium text-secondary">SÉCURITÉ DES ALIMENTS</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Academic Background & Certifications Mosaic -->
    <section class="w-full py-space-2xl md:py-space-3xl px-margin-mobile md:px-margin">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
        <!-- Academic Diplomas -->
        <div class="lg:col-span-7 space-y-space-lg">
          <div class="space-y-1">
            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
              FORMATION &amp; DIPLÔMES
            </span>
            <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">
              Parcours Académique Fondateur
            </h2>
          </div>

          <div class="space-y-space-md">
            <div
              v-for="item in academicBackground.slice(0, 2)"
              :key="item.title"
              class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-4 border border-outline-variant/30"
            >
              <div class="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span class="material-symbols-outlined text-[24px]">{{ item.icon }}</span>
              </div>
              <div class="space-y-1 flex-1">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="font-label-sm text-label-sm text-secondary font-semibold tabular-nums">
                    {{ item.period }}
                  </span>
                  <span class="font-code-metric text-code-metric text-outline">{{ item.badge }}</span>
                </div>
                <h3 class="font-headline-sm text-headline-sm text-primary">{{ item.title }}</h3>
                <p class="font-body-md text-body-md text-secondary font-medium">{{ item.subtitle }}</p>
                <p class="font-body-sm text-body-sm text-on-surface-variant">{{ item.school }}</p>
              </div>
            </div>

            <div class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-wrap items-center justify-between gap-3 border border-outline-variant/30">
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-[20px] text-secondary">workspace_premium</span>
                <div>
                  <span class="font-headline-sm text-headline-sm text-primary">
                    BEPC (2018 - 2019) &amp; CEPE (2013 - 2014)
                  </span>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">
                    Collège Le Petit Champion d'Abobo • GS Les Hirondelles
                  </p>
                </div>
              </div>
              <span class="font-code-metric text-code-metric text-secondary font-semibold">PARCOURS EXEMPLAIRE</span>
            </div>
          </div>
        </div>

        <!-- Certifications Badges -->
        <div class="lg:col-span-5 space-y-space-lg">
          <div class="space-y-1 flex items-end justify-between gap-2">
            <div>
              <span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                CERTIFICATIONS COMPLÉMENTAIRES
              </span>
              <h2 class="font-headline-lg text-headline-lg text-primary tracking-tight">Accréditations Spécifiques</h2>
            </div>
            <RouterLink
              to="/innovations-projets#certifications"
              class="font-label-sm text-label-sm text-secondary font-semibold hover:underline shrink-0"
            >
              Voir les 6 →
            </RouterLink>
          </div>

          <div class="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm space-y-space-md border border-outline-variant/30">
            <div
              v-for="cert in featuredCerts"
              :key="cert.code"
              class="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
            >
              <span class="material-symbols-outlined text-[24px] text-secondary shrink-0">{{ cert.icon }}</span>
              <div>
                <span class="font-headline-sm text-[16px] text-primary block leading-snug">{{ cert.title }}</span>
                <p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5 line-clamp-2">
                  {{ cert.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Direct Contact Module -->
    <section class="w-full py-space-2xl md:py-space-3xl px-margin-mobile md:px-margin bg-primary text-on-primary" id="contact">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center">
        <div class="lg:col-span-6 space-y-space-lg">
          <div class="space-y-space-xs">
            <span class="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-widest font-semibold">
              COLLABORATION • DISPONIBILITÉ IMMÉDIATE
            </span>
            <h2 class="font-display-md text-display-md-mobile md:text-display-md text-on-primary tracking-tight">
              Prêt à renforcer la rigueur de vos lignes industrielles
            </h2>
            <p class="font-body-lg text-body-md md:text-body-lg text-surface-container-high leading-relaxed">
              Recherche active de missions techniques, postes CDD/CDI en laboratoire de contrôle qualité, microbiologie ou
              analyse agrochimique en Côte d'Ivoire.
            </p>
          </div>

          <div class="space-y-space-md pt-space-xs">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-surface-container-highest/10 flex items-center justify-center text-secondary-fixed shrink-0">
                <span class="material-symbols-outlined text-[24px]">call</span>
              </div>
              <div>
                <span class="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-high">
                  Ligne directe / WhatsApp
                </span>
                <div class="flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                  <a
                    class="font-headline-sm text-headline-sm text-on-primary hover:text-secondary-fixed transition-colors font-semibold"
                    href="tel:+2250503392042"
                  >
                    {{ profileInfo.phonePrimary }}
                  </a>
                  <span class="text-surface-container-high">/</span>
                  <a
                    class="font-headline-sm text-headline-sm text-on-primary hover:text-secondary-fixed transition-colors font-semibold"
                    href="tel:+2250104392303"
                  >
                    {{ profileInfo.phoneSecondary }}
                  </a>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-surface-container-highest/10 flex items-center justify-center text-secondary-fixed shrink-0">
                <span class="material-symbols-outlined text-[24px]">mail</span>
              </div>
              <div>
                <span class="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-high">
                  Email professionnel
                </span>
                <div>
                  <a
                    class="font-headline-sm text-headline-sm text-on-primary hover:text-secondary-fixed transition-colors font-semibold break-all"
                    :href="`mailto:${profileInfo.email}`"
                  >
                    {{ profileInfo.email }}
                  </a>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-surface-container-highest/10 flex items-center justify-center text-secondary-fixed shrink-0">
                <span class="material-symbols-outlined text-[24px]">public</span>
              </div>
              <div>
                <span class="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-high">
                  Réseaux Professionnels
                </span>
                <div>
                  <a
                    class="font-headline-sm text-headline-sm text-secondary-fixed hover:underline flex items-center gap-1 font-semibold"
                    :href="profileInfo.linkedinUrl"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Profil LinkedIn Officiel
                    <span class="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Inquiry Form -->
        <div class="lg:col-span-6">
          <div class="bg-surface-container-lowest text-on-surface rounded-2xl p-space-xl shadow-2xl space-y-space-md">
            <div class="flex items-center justify-between pb-2 border-b border-surface-container">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                <span class="font-headline-sm text-headline-sm text-primary">Transmission Directe</span>
              </div>
              <span class="font-code-metric text-code-metric text-outline">PRIORITAIRE</span>
            </div>

            <div
              v-if="formSubmitted"
              class="p-space-lg rounded-xl bg-secondary-fixed/40 border border-secondary/30 text-on-secondary-fixed space-y-3"
            >
              <div class="flex items-center gap-2 font-headline-sm text-primary">
                <span class="material-symbols-outlined text-secondary">check_circle</span>
                <span>Message enregistré avec succès !</span>
              </div>
              <p class="font-body-sm text-on-surface-variant">
                Merci <strong>{{ form.name }}</strong>. Votre sollicitation (« {{ form.reason }} ») a bien été préparée
                pour <strong>{{ profileInfo.fullName }}</strong>, qui vous répondra sous 24 heures.
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                <a
                  :href="`mailto:${profileInfo.email}?subject=${encodeURIComponent(form.reason)}&body=${encodeURIComponent(form.message)}`"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
                >
                  <span class="material-symbols-outlined text-[16px]">mail</span>
                  <span>Ouvrir dans votre messagerie</span>
                </a>
                <button
                  type="button"
                  class="px-4 py-2 rounded-lg bg-surface-container text-primary font-label-md text-label-md"
                  @click="resetContactForm"
                >
                  Nouveau message
                </button>
              </div>
            </div>

            <form v-else class="space-y-space-md" @submit.prevent="handleContactSubmit">
              <div>
                <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-name">
                  Votre Nom &amp; Entreprise
                </label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="ex: Solibra, Ballo Food, Nestlé..."
                  required
                  type="text"
                />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div>
                  <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    v-model="form.email"
                    class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="nom@entreprise.ci"
                    required
                    type="email"
                  />
                </div>
                <div>
                  <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-phone">
                    Téléphone
                  </label>
                  <input
                    id="contact-phone"
                    v-model="form.phone"
                    class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="+225 00 00 00 00 00"
                    type="tel"
                  />
                </div>
              </div>
              <div>
                <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-reason">
                  Objet de la sollicitation
                </label>
                <select
                  id="contact-reason"
                  v-model="form.reason"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option>Recrutement Technologue / Contrôle Qualité</option>
                  <option>Mission d'Audit ou R&amp;D Agroalimentaire</option>
                  <option>Collaboration Numérique &amp; Design</option>
                  <option>Autre Demande Professionnelle</option>
                </select>
              </div>
              <div>
                <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-message">
                  Message / Détails du besoin
                </label>
                <textarea
                  id="contact-message"
                  v-model="form.message"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Décrivez succinctement les spécifications du poste ou de la mission..."
                  required
                  rows="3"
                ></textarea>
              </div>
              <button
                class="w-full py-3 bg-secondary hover:bg-on-secondary-container text-on-secondary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2"
                type="submit"
              >
                <span>Envoyer ma proposition</span>
                <span class="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
