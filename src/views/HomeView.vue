<script setup>
import { computed, ref, watchEffect } from 'vue'
import PortfolioStatusBanner from '../components/PortfolioStatusBanner.vue'
import { useContactForm } from '../composables/useContactForm'
import { usePortfolioData } from '../composables/usePortfolioData'
import { getInitials, normalizeMissionItem, toTelHref } from '../utils/portfolioHelpers'

defineEmits(['open-cv'])

const {
  profile,
  featuredExperiences,
  currentExperience,
  educations,
  certifications,
  loading,
  error,
  refreshPortfolioData
} = usePortfolioData()

const heroImgSrc = ref('')

watchEffect(() => {
  heroImgSrc.value = profile.value?.hero_photo_url || profile.value?.portrait_url || ''
})

function onHeroImgError() {
  const fallback = profile.value?.portrait_url || ''
  if (fallback && heroImgSrc.value !== fallback) {
    heroImgSrc.value = fallback
  }
}

const {
  form,
  submitting,
  submitted: formSubmitted,
  errorMessage: formError,
  lastSubmitted,
  submitForm: handleContactSubmit,
  resetAll: resetContactForm
} = useContactForm({
  sourcePage: 'home',
  defaultSubject: 'Recrutement Technologue / Contrôle Qualité'
})

const primaryEducations = computed(() => educations.value.slice(0, 2))
const secondaryEducations = computed(() => educations.value.slice(2))
const featuredCerts = computed(() => certifications.value.slice(0, 4))
</script>

<template>
  <div class="flex flex-col w-full">
    <PortfolioStatusBanner
      :loading="loading && !profile"
      :error="error"
      :empty="!loading && !error && !profile"
      empty-message="Aucun profil publié dans Supabase pour le moment."
      @retry="refreshPortfolioData"
    />

    <!-- Top Metric Ticker & Clinical Operational Strip -->
    <section
      v-if="profile"
      class="w-full bg-surface-container-low py-2.5 px-margin-mobile md:px-margin"
    >
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-on-surface-variant">
        <div class="flex items-center gap-3">
          <span class="flex h-2 w-2 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          <span v-if="profile.operational_status" class="font-code-metric text-code-metric uppercase tracking-widest text-primary font-semibold">
            {{ profile.operational_status }}
          </span>
          <span v-if="profile.operational_status && profile.current_site_badge" class="hidden sm:inline text-outline-variant font-code-metric text-code-metric">|</span>
          <span v-if="profile.current_site_badge" class="hidden sm:inline font-code-metric text-code-metric text-secondary font-medium">
            {{ profile.current_site_badge }}
          </span>
        </div>
        <div class="flex items-center gap-4 font-code-metric text-code-metric">
          <span v-if="profile.compliance_badge" class="inline-flex items-center gap-1.5 text-on-surface-variant">
            <span class="material-symbols-outlined text-[15px] text-secondary">verified</span>
            {{ profile.compliance_badge }}
          </span>
          <span v-if="profile.compliance_badge && profile.specialty_badge" class="hidden md:inline text-outline-variant">/</span>
          <span v-if="profile.specialty_badge" class="hidden md:inline-flex items-center gap-1 text-primary font-semibold">
            <span class="material-symbols-outlined text-[15px] text-secondary">science</span>
            {{ profile.specialty_badge }}
          </span>
        </div>
      </div>
    </section>

    <!-- Hero Section -->
    <section v-if="profile" class="w-full py-space-xl md:py-space-2xl px-margin-mobile md:px-margin relative overflow-hidden">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
        <!-- Left Column -->
        <div class="lg:col-span-7 flex flex-col space-y-space-md z-10">
          <div class="flex flex-wrap items-center gap-2.5">
            <div v-if="profile.availability_label" class="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full shadow-sm">
              <span class="w-2 h-2 rounded-full bg-secondary"></span>
              <span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                {{ profile.availability_label }}
              </span>
            </div>
            <div v-if="profile.location" class="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest rounded-full shadow-sm text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px] text-primary">location_on</span>
              <span class="font-label-sm text-label-sm">{{ profile.location }}</span>
            </div>
          </div>

          <div class="space-y-space-xs">
            <div v-if="profile.hero_kicker" class="flex items-center gap-2">
              <span class="font-code-metric text-code-metric tracking-widest text-secondary font-semibold uppercase">
                {{ profile.hero_kicker }}
              </span>
            </div>
            <h1 class="font-display-lg text-display-md-mobile md:text-display-lg text-primary tracking-tight">
              {{ profile.full_name }}
            </h1>
            <p class="font-headline-md text-headline-sm md:text-headline-md text-secondary leading-snug">
              {{ profile.title }}
            </p>
          </div>

          <p v-if="profile.bio" class="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {{ profile.bio }}
          </p>

          <!-- Current Position Endorsement Mini-Card -->
          <div
            v-if="currentExperience"
            class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm max-w-xl flex items-center justify-between gap-space-md border border-outline-variant/30"
          >
            <div class="flex items-center gap-3">
              <img
                v-if="currentExperience.logo_url"
                :alt="currentExperience.company"
                class="w-12 h-12 rounded-lg object-contain bg-surface-container p-1 shrink-0"
                :src="currentExperience.logo_url"
              />
              <div
                v-else
                class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary font-headline-sm shrink-0"
              >
                {{ getInitials(currentExperience.company) }}
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-headline-sm text-headline-sm text-primary">
                    {{ currentExperience.is_current ? 'Poste en cours :' : '' }} {{ currentExperience.company }}
                  </span>
                  <span
                    v-if="currentExperience.location"
                    class="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold"
                  >
                    {{ currentExperience.location }}
                  </span>
                </div>
                <p v-if="currentExperience.summary" class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {{ currentExperience.summary }}
                </p>
              </div>
            </div>
            <div class="hidden sm:flex flex-col items-end shrink-0">
              <span class="font-code-metric text-code-metric text-secondary font-semibold">
                {{ currentExperience.ref_code || 'STATION LABO' }}
              </span>
              <span class="font-label-sm text-label-sm text-outline">
                {{ currentExperience.status_badge || currentExperience.period_label }}
              </span>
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
              v-if="profile.cv_image_url"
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
                <span class="text-secondary font-semibold">{{ profile.profile_code || profile.initials }}</span>
                <div class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>STATUS: VERIFIED BIOPROFILE</span>
                </div>
              </div>

              <div class="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container shadow-inner">
                <img
                  v-if="heroImgSrc"
                  :alt="`Portrait ${profile.full_name}`"
                  class="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                  :src="heroImgSrc"
                  @error="onHeroImgError"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-outline">
                  <span class="material-symbols-outlined text-[64px]">person</span>
                </div>
                <div
                  class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/85 via-primary/35 to-transparent flex flex-col justify-end p-space-md text-on-primary"
                >
                  <span class="font-headline-sm text-headline-sm leading-tight">{{ profile.short_name }}</span>
                  <span class="font-body-sm text-body-sm text-surface-container-high opacity-90">
                    {{ profile.subtitle }}
                  </span>
                </div>
              </div>

              <div class="mt-3 pt-3 flex items-center justify-between text-on-surface-variant">
                <a
                  v-if="profile.phone_primary"
                  class="flex items-center gap-2 hover:text-secondary transition-colors"
                  :href="toTelHref(profile.phone_primary)"
                >
                  <span class="material-symbols-outlined text-[18px] text-secondary">call</span>
                  <span class="font-code-metric text-code-metric font-medium text-primary tabular-nums">
                    {{ profile.phone_primary }}
                  </span>
                </a>
                <a
                  v-if="profile.linkedin_url"
                  class="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary hover:underline font-semibold"
                  :href="profile.linkedin_url"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                  <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>

            <div
              v-if="profile.hero_badge_value || profile.hero_badge_label"
              class="absolute -bottom-6 -left-6 bg-surface-container-lowest rounded-xl p-space-md shadow-lg hidden sm:flex items-center gap-3 border border-outline-variant/30"
            >
              <div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined text-[22px]">biotech</span>
              </div>
              <div>
                <div class="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
                  {{ profile.hero_badge_value }}
                </div>
                <div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {{ profile.hero_badge_label }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Performance Metrics Section -->
    <section
      v-if="profile?.home_metrics?.length"
      class="w-full py-space-xl px-margin-mobile md:px-margin bg-surface-container-lowest shadow-sm"
    >
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          <div
            v-for="metric in profile.home_metrics"
            :key="metric.code || metric.label"
            class="bg-surface-container-low rounded-xl p-space-md md:p-space-lg flex flex-col justify-between space-y-space-sm hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between">
              <span class="font-code-metric text-code-metric text-secondary font-semibold">{{ metric.code }}</span>
              <span class="material-symbols-outlined text-[20px] text-secondary">{{ metric.icon || 'insights' }}</span>
            </div>
            <div>
              <div class="font-display-md text-display-md-mobile md:text-display-md text-primary tabular-nums">
                {{ metric.value }}
              </div>
              <p class="font-label-md text-label-md text-primary font-semibold mt-1">{{ metric.label }}</p>
              <p class="font-body-sm text-body-sm text-on-surface-variant">{{ metric.description }}</p>
            </div>
            <div class="w-full bg-surface-container h-1 rounded-full overflow-hidden">
              <div class="bg-secondary h-full rounded-full" :style="{ width: `${metric.progress ?? 100}%` }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- The 3 Core Pillars Section -->
    <section v-if="profile?.core_pillars?.length" class="w-full py-space-2xl md:py-space-3xl px-margin-mobile md:px-margin">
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
            v-for="(pillar, index) in profile.core_pillars"
            :key="pillar.id || pillar.title"
            class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-space-lg border border-outline-variant/30"
            :class="index === 0 ? 'md:col-span-12 lg:col-span-4' : 'md:col-span-6 lg:col-span-4'"
          >
            <div class="space-y-space-md">
              <div class="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined text-[28px]">{{ pillar.icon || 'biotech' }}</span>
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
            <div v-if="pillar.tags?.length" class="space-y-space-sm pt-space-sm">
              <div v-if="pillar.tagsTitle" class="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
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

        <div v-if="loading && !featuredExperiences.length" class="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          <div v-for="n in 2" :key="n" class="h-72 rounded-2xl bg-surface-container-lowest animate-pulse border border-outline-variant/20"></div>
        </div>

        <div v-else-if="featuredExperiences.length" class="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          <div
            v-for="exp in featuredExperiences"
            :key="exp.id"
            class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm hover:shadow-md transition-shadow space-y-space-md relative overflow-hidden flex flex-col justify-between border border-outline-variant/30"
          >
            <div class="space-y-space-md">
              <div class="flex items-start justify-between gap-space-md">
                <div class="flex items-center gap-3">
                  <img
                    v-if="exp.logo_url"
                    :alt="exp.company"
                    class="w-14 h-14 rounded-xl object-contain bg-surface-container p-1 shadow-sm shrink-0"
                    :src="exp.logo_url"
                  />
                  <div
                    v-else
                    class="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center text-primary font-headline-md font-bold shrink-0"
                  >
                    {{ getInitials(exp.company) }}
                  </div>
                  <div>
                    <h3 class="font-headline-sm text-headline-sm text-primary">{{ exp.company_short || exp.company }}</h3>
                    <span class="font-body-sm text-body-sm text-secondary font-semibold">
                      {{ exp.role }}<template v-if="exp.contract_type"> ({{ exp.contract_type }})</template>
                    </span>
                  </div>
                </div>
                <span
                  v-if="exp.status_badge || exp.is_current"
                  class="px-2.5 py-1 rounded-full font-label-sm text-label-sm font-semibold shrink-0"
                  :class="
                    exp.is_current
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container text-on-surface-variant'
                  "
                >
                  {{ exp.status_badge || (exp.is_current ? 'En poste' : exp.period_label) }}
                </span>
              </div>

              <p v-if="exp.summary" class="font-body-md text-body-md text-on-surface-variant">
                {{ exp.summary }}
              </p>

              <div v-if="exp.missions?.length" class="bg-surface-container-low rounded-xl p-space-md space-y-2">
                <div class="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">
                  {{ exp.missions_title || 'Missions et Résultats Clés :' }}
                </div>
                <ul class="space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
                  <li v-for="(mission, idx) in exp.missions.slice(0, 3)" :key="idx" class="flex items-start gap-2">
                    <span class="material-symbols-outlined text-[16px] text-secondary shrink-0 mt-0.5">check_circle</span>
                    <span>
                      <strong v-if="normalizeMissionItem(mission).title" class="text-primary">
                        {{ normalizeMissionItem(mission).title }} :
                      </strong>
                      {{ normalizeMissionItem(mission).description }}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="flex items-center justify-between text-on-surface-variant pt-2 gap-2 flex-wrap">
              <span v-if="exp.location" class="font-code-metric text-code-metric uppercase">{{ exp.location }}</span>
              <span v-if="exp.ref_code" class="font-code-metric text-code-metric font-medium text-secondary">
                {{ exp.ref_code }}
              </span>
            </div>
          </div>
        </div>

        <div v-else class="bg-surface-container-lowest rounded-2xl p-space-xl text-center border border-outline-variant/30 text-on-surface-variant font-body-md">
          Aucune expérience professionnelle publiée pour le moment.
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

          <div v-if="educations.length" class="space-y-space-md">
            <div
              v-for="item in primaryEducations"
              :key="item.id"
              class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-4 border border-outline-variant/30"
            >
              <div class="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span class="material-symbols-outlined text-[24px]">{{ item.icon || 'school' }}</span>
              </div>
              <div class="space-y-1 flex-1">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="font-label-sm text-label-sm text-secondary font-semibold tabular-nums">
                    {{ item.period_label }}
                  </span>
                  <span v-if="item.badge" class="font-code-metric text-code-metric text-outline">{{ item.badge }}</span>
                </div>
                <h3 class="font-headline-sm text-headline-sm text-primary">{{ item.degree_title }}</h3>
                <p v-if="item.subtitle" class="font-body-md text-body-md text-secondary font-medium">{{ item.subtitle }}</p>
                <p class="font-body-sm text-body-sm text-on-surface-variant">{{ item.institution }}</p>
              </div>
            </div>

            <div
              v-if="secondaryEducations.length"
              class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-wrap items-center justify-between gap-3 border border-outline-variant/30"
            >
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-[20px] text-secondary">workspace_premium</span>
                <div>
                  <span class="font-headline-sm text-headline-sm text-primary">
                    {{ secondaryEducations.map((e) => `${e.degree_title} (${e.period_label})`).join(' • ') }}
                  </span>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">
                    {{ secondaryEducations.map((e) => e.institution).join(' • ') }}
                  </p>
                </div>
              </div>
              <span class="font-code-metric text-code-metric text-secondary font-semibold">PARCOURS EXEMPLAIRE</span>
            </div>
          </div>

          <div
            v-else
            class="bg-surface-container-lowest rounded-xl p-space-lg text-center border border-outline-variant/30 text-on-surface-variant font-body-sm"
          >
            Aucune formation académique publiée pour le moment.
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
              v-if="certifications.length"
              to="/innovations-projets#certifications"
              class="font-label-sm text-label-sm text-secondary font-semibold hover:underline shrink-0"
            >
              Voir les {{ certifications.length }} →
            </RouterLink>
          </div>

          <div
            v-if="featuredCerts.length"
            class="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm space-y-space-md border border-outline-variant/30"
          >
            <div
              v-for="cert in featuredCerts"
              :key="cert.id || cert.code"
              class="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
            >
              <span class="material-symbols-outlined text-[24px] text-secondary shrink-0">{{ cert.icon || 'workspace_premium' }}</span>
              <div>
                <span class="font-headline-sm text-[16px] text-primary block leading-snug">{{ cert.title }}</span>
                <p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5 line-clamp-2">
                  {{ cert.description }}
                </p>
              </div>
            </div>
          </div>

          <div
            v-else
            class="bg-surface-container-lowest rounded-2xl p-space-lg text-center border border-outline-variant/30 text-on-surface-variant font-body-sm"
          >
            Aucune certification publiée pour le moment.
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

          <div v-if="profile" class="space-y-space-md pt-space-xs">
            <div v-if="profile.phone_primary || profile.phone_secondary" class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-surface-container-highest/10 flex items-center justify-center text-secondary-fixed shrink-0">
                <span class="material-symbols-outlined text-[24px]">call</span>
              </div>
              <div>
                <span class="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-high">
                  Ligne directe / WhatsApp
                </span>
                <div class="flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                  <a
                    v-if="profile.phone_primary"
                    class="font-headline-sm text-headline-sm text-on-primary hover:text-secondary-fixed transition-colors font-semibold"
                    :href="toTelHref(profile.phone_primary)"
                  >
                    {{ profile.phone_primary }}
                  </a>
                  <span v-if="profile.phone_primary && profile.phone_secondary" class="text-surface-container-high">/</span>
                  <a
                    v-if="profile.phone_secondary"
                    class="font-headline-sm text-headline-sm text-on-primary hover:text-secondary-fixed transition-colors font-semibold"
                    :href="toTelHref(profile.phone_secondary)"
                  >
                    {{ profile.phone_secondary }}
                  </a>
                </div>
              </div>
            </div>

            <div v-if="profile.email" class="flex items-center gap-4">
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
                    :href="`mailto:${profile.email}`"
                  >
                    {{ profile.email }}
                  </a>
                </div>
              </div>
            </div>

            <div v-if="profile.linkedin_url" class="flex items-center gap-4">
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
                    :href="profile.linkedin_url"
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
              v-if="formSubmitted && lastSubmitted"
              class="p-space-lg rounded-xl bg-secondary-fixed/40 border border-secondary/30 text-on-secondary-fixed space-y-3"
            >
              <div class="flex items-center gap-2 font-headline-sm text-primary">
                <span class="material-symbols-outlined text-secondary">check_circle</span>
                <span>Message enregistré avec succès !</span>
              </div>
              <p class="font-body-sm text-on-surface-variant">
                Merci <strong>{{ lastSubmitted.name }}</strong>. Votre sollicitation (« {{ lastSubmitted.subject }} »)
                a bien été transmise à <strong>{{ profile?.full_name || 'Jean Yves Diomandé' }}</strong>, qui vous
                répondra sous 24 heures.
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                <a
                  v-if="profile?.email"
                  :href="`mailto:${profile.email}?subject=${encodeURIComponent(lastSubmitted.subject)}&body=${encodeURIComponent(lastSubmitted.message)}`"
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

            <form v-else class="space-y-space-md" novalidate @submit.prevent="handleContactSubmit">
              <div
                v-if="formError"
                role="alert"
                class="p-3 rounded-lg bg-error-container text-on-error-container font-body-sm text-body-sm flex items-center gap-2 border border-error/20"
              >
                <span class="material-symbols-outlined text-[18px] shrink-0">error</span>
                <span>{{ formError }}</span>
              </div>
              <div>
                <label class="block font-label-md text-label-md text-on-surface mb-1 font-semibold" for="contact-name">
                  Votre Nom &amp; Entreprise
                </label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  :disabled="submitting"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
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
                    :disabled="submitting"
                    class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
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
                    :disabled="submitting"
                    class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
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
                  v-model="form.subject"
                  :disabled="submitting"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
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
                  :disabled="submitting"
                  class="w-full bg-surface-container-low px-4 py-2.5 rounded-lg text-primary font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
                  placeholder="Décrivez succinctement les spécifications du poste ou de la mission..."
                  required
                  rows="3"
                ></textarea>
              </div>
              <button
                class="w-full py-3 bg-secondary hover:bg-on-secondary-container text-on-secondary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                :disabled="submitting"
                type="submit"
              >
                <span>{{ submitting ? 'Enregistrement en cours...' : 'Envoyer ma proposition' }}</span>
                <span class="material-symbols-outlined text-[18px]">
                  {{ submitting ? 'progress_activity' : 'send' }}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
