<script setup>
import { computed, ref, watchEffect } from 'vue'
import PortfolioStatusBanner from '../components/PortfolioStatusBanner.vue'
import { usePortfolioData } from '../composables/usePortfolioData'
import { normalizeMissionItem } from '../utils/portfolioHelpers'

const {
  profile,
  experiences,
  educations,
  domainSkills,
  projects,
  loading,
  error,
  refreshPortfolioData
} = usePortfolioData()

const activeAnchor = ref('')

const timelineAnchors = computed(() => {
  const items = experiences.value.map((exp) => ({
    id: exp.slug,
    company: exp.company_short || exp.company,
    role: exp.role,
    period: exp.period_label,
    activeDot: exp.is_current,
    academic: false
  }))

  if (educations.value.length > 0) {
    const years = educations.value
      .flatMap((e) => [e.start_year, e.end_year])
      .filter((y) => typeof y === 'number')
    const periodSpan =
      years.length >= 2 ? `${Math.min(...years)} – ${Math.max(...years)}` : educations.value[0]?.period_label || ''

    items.push({
      id: 'section-formation',
      company: 'Formation Académique',
      role: educations.value.slice(0, 2).map((e) => e.degree_title).join(' · '),
      period: periodSpan,
      activeDot: false,
      academic: true
    })
  }

  return items
})

watchEffect(() => {
  if (!activeAnchor.value && timelineAnchors.value.length > 0) {
    activeAnchor.value = timelineAnchors.value[0].id
  }
})

function scrollToSection(id) {
  activeAnchor.value = id
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

function getCombinedSkills(exp) {
  const names = new Set(exp.applied_skills || [])
  for (const s of exp.relational_skills || []) {
    if (s?.title) names.add(s.title)
  }
  return Array.from(names)
}

function getLinkedProjects(expId) {
  return projects.value.filter((p) => p.experience_id === expId)
}

const telemetry = computed(() => profile.value?.laboratory_telemetry || {})
</script>

<template>
  <div class="flex flex-col w-full">
    <PortfolioStatusBanner :loading="loading && !experiences.length && !educations.length" :error="error" @retry="refreshPortfolioData" />

    <!-- Interactive Sub-navigation / Executive Header -->
    <section class="w-full bg-surface-container-lowest shadow-sm">
      <div
        class="max-w-7xl mx-auto px-margin-mobile md:px-margin py-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md"
      >
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <span class="inline-flex w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
            <span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
              Parcours Professionnel &amp; R&amp;D
            </span>
            <span class="font-code-metric text-code-metric text-on-surface-variant/60 md:ml-2">
              ARCHIVE RÉF: EXP-2024-2026
            </span>
          </div>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Traçabilité complète des missions en contrôle physico-chimique, microbiologique et supervision de lignes
            industrielles agroalimentaires en Côte d'Ivoire.
          </p>
        </div>

        <div class="flex items-center gap-space-sm overflow-x-auto pb-1 md:pb-0">
          <div class="px-space-md py-2 rounded-xl bg-surface-container-low flex flex-col items-start min-w-[110px]">
            <span class="font-code-metric text-code-metric text-outline uppercase">Missions</span>
            <span class="font-display-md text-headline-sm text-primary font-bold tabular-nums">
              {{ experiences.length }} {{ experiences.length > 1 ? 'Pôles' : 'Pôle' }}
            </span>
          </div>
          <div
            v-if="telemetry.conformityRate"
            class="px-space-md py-2 rounded-xl bg-surface-container-low flex flex-col items-start min-w-[110px]"
          >
            <span class="font-code-metric text-code-metric text-outline uppercase">Conformité</span>
            <span class="font-display-md text-headline-sm text-secondary font-bold tabular-nums">
              {{ telemetry.conformityRate }}
            </span>
          </div>
          <div class="px-space-md py-2 rounded-xl bg-surface-container-low flex flex-col items-start min-w-[110px]">
            <span class="font-code-metric text-code-metric text-outline uppercase">Diplômes</span>
            <span class="font-display-md text-headline-sm text-primary font-bold tabular-nums">
              {{ educations.length }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Timeline Content -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin py-space-2xl w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <!-- Left Sidebar -->
        <aside class="lg:col-span-4 lg:sticky lg:top-28 space-y-space-md">
          <div class="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm space-y-space-md border border-outline-variant/30">
            <div class="flex items-center justify-between">
              <span class="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold">
                Repères de Carrière
              </span>
              <span class="font-code-metric text-code-metric text-secondary px-2 py-0.5 rounded bg-secondary-fixed/40">
                Actif
              </span>
            </div>

            <nav v-if="timelineAnchors.length" class="space-y-2" aria-label="Repères chronologiques">
              <button
                v-for="item in timelineAnchors"
                :key="item.id"
                type="button"
                class="w-full text-left group flex items-start gap-3 p-3 rounded-lg transition-all"
                :class="activeAnchor === item.id ? 'bg-surface-container-high/60' : 'hover:bg-surface-container-low'"
                @click="scrollToSection(item.id)"
              >
                <span
                  class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 transition-colors"
                  :class="
                    item.academic
                      ? 'bg-tertiary-fixed-dim'
                      : activeAnchor === item.id || item.activeDot
                        ? 'bg-secondary'
                        : 'bg-outline-variant group-hover:bg-secondary'
                  "
                ></span>
                <div class="flex flex-col min-w-0">
                  <span class="font-headline-sm text-label-lg text-primary group-hover:text-secondary transition-colors">
                    {{ item.company }}
                  </span>
                  <span class="font-body-sm text-body-sm text-on-surface-variant truncate">{{ item.role }}</span>
                  <span class="font-code-metric text-label-sm text-outline tabular-nums">{{ item.period }}</span>
                </div>
              </button>
            </nav>
            <p v-else class="font-body-sm text-body-sm text-on-surface-variant">
              Aucun repère chronologique publié.
            </p>

            <div v-if="domainSkills.length" class="pt-space-md space-y-2">
              <span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                Domaines d'Intervention
              </span>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="domain in domainSkills"
                  :key="domain.id"
                  class="px-2 py-1 bg-surface-container text-on-surface-variant rounded font-code-metric text-label-sm"
                >
                  {{ domain.title }}
                </span>
              </div>
            </div>
          </div>

          <div class="p-space-md rounded-xl bg-primary text-on-primary shadow-sm flex items-center gap-space-md">
            <div class="w-10 h-10 rounded-lg bg-surface-container-highest/20 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[22px] text-secondary-fixed">biotech</span>
            </div>
            <div class="flex flex-col">
              <span class="font-headline-sm text-label-lg font-bold">Standard Industriel</span>
              <span class="font-body-sm text-label-sm text-inverse-primary/80">
                {{ profile?.compliance_badge || 'Respect rigoureux des normes qualité & ISO 22000.' }}
              </span>
            </div>
          </div>
        </aside>

        <!-- Right Main Column -->
        <div class="lg:col-span-8 space-y-space-2xl">
          <!-- Loading placeholders -->
          <div v-if="loading && !experiences.length" class="space-y-space-lg">
            <div v-for="n in 2" :key="n" class="h-80 rounded-xl bg-surface-container-lowest animate-pulse border border-outline-variant/20"></div>
          </div>

          <!-- Empty experiences -->
          <div
            v-else-if="!experiences.length"
            class="p-space-xl rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-center text-on-surface-variant font-body-md"
          >
            Aucune expérience professionnelle publiée pour le moment.
          </div>

          <!-- Experiences List -->
          <article
            v-for="exp in experiences"
            :key="exp.id"
            :id="exp.slug"
            class="p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all space-y-space-lg relative overflow-hidden border border-outline-variant/30"
          >
            <div
              v-if="exp.is_current"
              class="absolute -right-8 -top-8 w-32 h-32 bg-secondary-fixed/20 rounded-full blur-2xl pointer-events-none"
            ></div>

            <div class="flex flex-wrap items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-md">
                <div class="w-16 h-16 rounded-xl overflow-hidden bg-surface-container shadow-sm shrink-0 flex items-center justify-center p-1">
                  <img v-if="exp.logo_url" :alt="exp.company" class="w-full h-full object-contain" :src="exp.logo_url" />
                  <span v-else class="material-symbols-outlined text-[36px] text-primary">{{ exp.icon || 'factory' }}</span>
                </div>
                <div class="flex flex-col">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h2 class="font-headline-md text-headline-md text-primary">{{ exp.role }}</h2>
                    <span
                      v-if="exp.status_badge && exp.is_current"
                      class="px-2.5 py-0.5 rounded-full bg-secondary-fixed/50 text-secondary font-label-md text-label-md font-semibold"
                    >
                      {{ exp.status_badge }}
                    </span>
                  </div>
                  <span class="font-headline-sm text-label-lg text-on-surface-variant font-medium">
                    {{ exp.company }}<template v-if="exp.contract_type"> · {{ exp.contract_type }}</template>
                  </span>
                  <div class="flex items-center gap-2 mt-1 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                    <span>{{ exp.period_label }}</span>
                    <template v-if="exp.duration_label">
                      <span class="text-outline-variant">•</span>
                      <span>{{ exp.duration_label }}</span>
                    </template>
                  </div>
                  <div v-if="exp.location" class="flex items-center gap-2 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    <span>{{ exp.location }}</span>
                  </div>
                </div>
              </div>
              <div
                v-if="exp.ref_code"
                class="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-code-metric text-label-sm font-semibold flex items-center gap-1.5 self-start"
              >
                <span class="material-symbols-outlined text-[16px] text-secondary">verified</span>
                <span>{{ exp.ref_code }}</span>
              </div>
            </div>

            <!-- Linked R&D Projects if any -->
            <div v-if="getLinkedProjects(exp.id).length" class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div
                v-for="proj in getLinkedProjects(exp.id)"
                :key="proj.id"
                class="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between space-y-space-sm"
              >
                <div class="space-y-1">
                  <span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                    {{ proj.pillar_label || 'Projet R&D Associé' }}
                  </span>
                  <h3 class="font-headline-sm text-headline-sm text-primary">{{ proj.title }}</h3>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">{{ proj.summary || proj.description }}</p>
                </div>
                <div v-if="proj.tags?.length" class="flex flex-wrap items-center gap-2 pt-2">
                  <span
                    v-for="t in proj.tags"
                    :key="t"
                    class="px-2 py-1 rounded bg-secondary-fixed/50 text-secondary font-code-metric text-label-sm"
                  >
                    {{ t }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Media Gallery if any -->
            <div v-if="exp.media_items?.length" class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div
                v-for="(media, mIdx) in exp.media_items"
                :key="mIdx"
                class="relative rounded-xl overflow-hidden bg-surface-container shadow-sm group"
              >
                <img
                  :alt="media.alt || media.title || exp.company"
                  class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  :src="media.url"
                />
                <div
                  v-if="media.title || media.subtitle"
                  class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-md"
                >
                  <div class="text-on-primary">
                    <span v-if="media.title" class="font-label-md text-label-md font-semibold text-secondary-fixed block">
                      {{ media.title }}
                    </span>
                    <p v-if="media.subtitle" class="font-body-sm text-body-sm opacity-90">
                      {{ media.subtitle }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Missions -->
            <div v-if="exp.summary || exp.missions?.length" class="space-y-space-sm">
              <span class="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-secondary">science</span>
                {{ exp.missions_title || 'Missions Spécifiques & Analyses Opérationnelles' }}
              </span>
              <p v-if="exp.summary" class="font-body-md text-body-md text-on-surface-variant">
                {{ exp.summary }}
              </p>
              <ul v-if="exp.missions?.length" class="space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li v-for="(mission, idx) in exp.missions" :key="idx" class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong v-if="normalizeMissionItem(mission).title" class="text-primary">
                      {{ normalizeMissionItem(mission).title }} :
                    </strong>
                    {{ normalizeMissionItem(mission).description }}
                  </span>
                </li>
              </ul>
            </div>

            <!-- KPIs Grid -->
            <div
              v-if="exp.kpis?.length"
              class="grid grid-cols-2 sm:grid-cols-4 gap-space-sm p-space-md rounded-xl bg-surface-container-low tabular-nums"
            >
              <div v-for="(kpi, kIdx) in exp.kpis" :key="kIdx" class="flex flex-col">
                <span class="font-code-metric text-label-sm text-outline uppercase">{{ kpi.label }}</span>
                <span
                  class="font-display-md text-headline-sm font-bold"
                  :class="kpi.highlight ? 'text-secondary' : 'text-primary'"
                >
                  {{ kpi.value }}
                </span>
              </div>
            </div>

            <!-- Applied Skills Tags -->
            <div v-if="getCombinedSkills(exp).length" class="flex items-center gap-2 flex-wrap pt-2">
              <span class="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">
                Compétences appliquées :
              </span>
              <span
                v-for="tag in getCombinedSkills(exp)"
                :key="tag"
                class="px-2.5 py-1 rounded bg-surface-container text-primary font-code-metric text-label-sm font-medium"
              >
                {{ tag }}
              </span>
            </div>
          </article>

          <!-- FORMATION ACADÉMIQUE -->
          <section
            id="section-formation"
            class="p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm space-y-space-lg border border-outline-variant/30"
          >
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-space-sm">
                <div class="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-[24px] text-secondary-fixed">school</span>
                </div>
                <div>
                  <h2 class="font-headline-md text-headline-md text-primary">Formation Académique &amp; Diplômes</h2>
                  <span class="font-body-sm text-body-sm text-on-surface-variant">
                    Cursus diplômant d'excellence technique et biochimique
                  </span>
                </div>
              </div>
              <span class="font-code-metric text-code-metric text-outline uppercase">
                MINISTÈRE ÉDUCATION / ENSEIGNEMENT TECH.
              </span>
            </div>

            <div v-if="educations.length" class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div
                v-for="item in educations"
                :key="item.id"
                class="p-space-lg rounded-xl bg-surface-container-low space-y-space-sm relative overflow-hidden"
              >
                <div class="flex items-center justify-between">
                  <span
                    class="font-code-metric text-label-sm font-bold px-2 py-0.5 rounded tabular-nums"
                    :class="
                      item.is_highlighted
                        ? 'text-secondary bg-secondary-fixed/50'
                        : 'text-primary bg-surface-container-highest'
                    "
                  >
                    {{ item.period_label }}
                  </span>
                  <span class="material-symbols-outlined text-secondary text-[20px]">{{ item.icon || 'school' }}</span>
                </div>
                <h3 class="font-headline-sm text-headline-sm text-primary">{{ item.degree_title }}</h3>
                <p v-if="item.subtitle" class="font-body-sm text-body-sm text-secondary font-medium">{{ item.subtitle }}</p>
                <p class="font-body-sm text-body-sm text-on-surface-variant">
                  {{ item.institution }}<template v-if="item.location"> • {{ item.location }}</template>
                </p>
                <div v-if="item.details" class="pt-2 text-outline font-body-sm text-body-sm">{{ item.details }}</div>
              </div>
            </div>

            <p v-else class="font-body-sm text-body-sm text-on-surface-variant text-center py-space-md">
              Aucune formation académique publiée pour le moment.
            </p>
          </section>

          <!-- Contact CTA Banner -->
          <div class="p-space-xl rounded-xl bg-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-space-lg">
            <div class="space-y-1">
              <h3 class="font-headline-sm text-headline-sm text-primary font-bold">
                Besoin d'un audit de laboratoire ou d'un renfort Qualité ?
              </h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant max-w-xl">
                Disponible pour des missions industrielles en Côte d'Ivoire et dans la sous-région ouest-africaine
                (analyses de process, traçabilité, protocoles HACCP).
              </p>
            </div>
            <div class="flex items-center gap-space-sm shrink-0">
              <RouterLink
                to="/innovations-projets#contact-section"
                class="px-space-lg py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-all shadow-sm flex items-center gap-2"
              >
                <span class="material-symbols-outlined text-[18px]">send</span>
                <span>Prendre Contact</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
