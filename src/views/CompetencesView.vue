<script setup>
import { computed, ref } from 'vue'
import PortfolioStatusBanner from '../components/PortfolioStatusBanner.vue'
import { usePortfolioData } from '../composables/usePortfolioData'

const {
  profile,
  labProtocols,
  skillBars,
  labInstruments,
  loading,
  error,
  refreshPortfolioData
} = usePortfolioData()

const activeFilter = ref('all')
const selectedProtocol = ref(null)
const exportNotice = ref(false)

const filterButtons = computed(() => [
  { key: 'all', label: `Tous (${labProtocols.value.length})` },
  {
    key: 'physico-chimie',
    label: `Physico-Chimie (${labProtocols.value.filter((p) => p.category === 'physico-chimie').length})`
  },
  {
    key: 'microbio',
    label: `Microbiologie & BPL (${labProtocols.value.filter((p) => p.category === 'microbio').length})`
  },
  {
    key: 'sanitation',
    label: `Sanitation CIP & Gaz (${labProtocols.value.filter((p) => p.category === 'sanitation').length})`
  }
])

const filteredProtocols = computed(() => {
  if (activeFilter.value === 'all') return labProtocols.value
  return labProtocols.value.filter((p) => p.category === activeFilter.value)
})

const leftSkills = computed(() => skillBars.value.filter((s) => s.column_index === 1))
const rightSkills = computed(() => skillBars.value.filter((s) => s.column_index === 2))
const telemetry = computed(() => profile.value?.laboratory_telemetry || {})

function triggerMethodExport() {
  exportNotice.value = true
  window.print()
  setTimeout(() => {
    exportNotice.value = false
  }, 5000)
}
</script>

<template>
  <div class="flex flex-col w-full">
    <PortfolioStatusBanner :loading="loading && !labProtocols.length && !skillBars.length" :error="error" @retry="refreshPortfolioData" />

    <!-- Top Calibrated Telemetry Banner -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-lg pb-space-md w-full">
      <div class="flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low p-space-md rounded-xl shadow-sm">
        <div class="flex flex-wrap items-center gap-space-sm">
          <span
            v-if="telemetry.bannerLocation || profile?.current_site_badge"
            class="inline-flex items-center gap-1.5 px-space-sm py-1 bg-secondary-container/40 text-on-secondary-container rounded font-label-sm text-label-sm uppercase tracking-wider font-semibold"
          >
            <span class="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
            {{ telemetry.bannerLocation || profile?.current_site_badge }}
          </span>
          <span
            v-if="telemetry.bannerStandards || profile?.compliance_badge"
            class="hidden sm:inline font-code-metric text-code-metric text-on-surface-variant font-medium"
          >
            {{ telemetry.bannerStandards || profile?.compliance_badge }}
          </span>
        </div>
        <div class="flex items-center gap-space-md font-code-metric text-code-metric text-secondary font-semibold">
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined text-[16px]">biotech</span>
            {{ labProtocols.length }} Protocoles Normalisés
          </span>
          <span v-if="telemetry.bannerAlert" class="hidden md:flex items-center gap-1">
            <span class="material-symbols-outlined text-[16px]">verified</span>
            {{ telemetry.bannerAlert }}
          </span>
        </div>
      </div>
    </section>

    <!-- Editorial Section Header -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-lg pb-space-2xl w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
        <div class="lg:col-span-8 space-y-space-md">
          <div class="flex items-center gap-2 text-secondary font-label-md text-label-md uppercase tracking-widest font-semibold">
            <span class="material-symbols-outlined text-[18px]">science</span>
            Répertoire Technique Opérationnel
          </div>
          <h1 class="font-headline-lg text-headline-lg text-primary tracking-tight md:text-[38px] md:leading-[46px]">
            Compétences de Laboratoire &amp; Contrôle Qualité Agroalimentaire
          </h1>
          <p class="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-3xl">
            Protocoles analytiques rigoureux déployés en environnement brassicole et d'embouteillage industriel.
            Maîtrise intégrale des analyses physico-chimiques, de la viabilité microbiologique et du contrôle sanitaire
            CIP.
          </p>
        </div>

        <div
          v-if="telemetry.conformityRate || telemetry.traceabilityValue || telemetry.precisionValue"
          class="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md border border-outline-variant/30"
        >
          <div class="flex items-baseline justify-between">
            <span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Conformité aux Barèmes
            </span>
            <span class="font-code-metric text-code-metric text-secondary font-bold tabular-nums">
              {{ telemetry.conformityRate }}
            </span>
          </div>
          <div class="w-full bg-surface-container h-2 rounded-full overflow-hidden">
            <div
              class="bg-secondary h-full rounded-full transition-all duration-700"
              :style="{ width: `${telemetry.conformityPercent ?? 100}%` }"
            ></div>
          </div>
          <div class="grid grid-cols-2 gap-space-sm pt-space-xs text-left tabular-nums">
            <div v-if="telemetry.traceabilityValue" class="p-space-xs bg-surface-container-low rounded">
              <span class="block font-headline-sm text-headline-sm text-primary">{{ telemetry.traceabilityValue }}</span>
              <span class="font-label-sm text-label-sm text-on-surface-variant">{{ telemetry.traceabilityLabel }}</span>
            </div>
            <div v-if="telemetry.precisionValue" class="p-space-xs bg-surface-container-low rounded">
              <span class="block font-headline-sm text-headline-sm text-secondary">{{ telemetry.precisionValue }}</span>
              <span class="font-label-sm text-label-sm text-on-surface-variant">{{ telemetry.precisionLabel }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Visual Laboratory Atmosphere & Metrology Chart -->
    <section
      v-if="telemetry.spotlightTitle || telemetry.metrics?.length"
      class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-3xl w-full"
    >
      <div class="grid grid-cols-1 md:grid-cols-12 gap-space-lg">
        <div
          v-if="telemetry.spotlightTitle"
          class="md:col-span-4 relative rounded-xl overflow-hidden shadow-md group min-h-[300px] flex flex-col justify-end p-space-lg bg-primary"
        >
          <div
            v-if="telemetry.spotlightImageUrl"
            class="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-700"
            :style="{ backgroundImage: `url('${telemetry.spotlightImageUrl}')` }"
          ></div>
          <div class="relative z-10 space-y-2">
            <span
              v-if="telemetry.spotlightBadge"
              class="px-2.5 py-1 bg-secondary text-on-secondary font-label-sm text-label-sm rounded uppercase tracking-wider font-semibold"
            >
              {{ telemetry.spotlightBadge }}
            </span>
            <h2 class="font-headline-sm text-headline-sm text-on-primary">{{ telemetry.spotlightTitle }}</h2>
            <p v-if="telemetry.spotlightDescription" class="font-body-sm text-body-sm text-surface-container-highest">
              {{ telemetry.spotlightDescription }}
            </p>
          </div>
        </div>

        <div
          v-if="telemetry.metrics?.length"
          class="bg-surface-container-lowest p-space-lg md:p-space-xl rounded-xl shadow-sm flex flex-col justify-between border border-outline-variant/30"
          :class="telemetry.spotlightTitle ? 'md:col-span-8' : 'md:col-span-12'"
        >
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-md">
            <div>
              <span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                Matrice Métrologique en Ligne
              </span>
              <h2 class="font-headline-sm text-headline-sm text-primary">
                Tableau de Bord Métrologique &amp; Étalonnage
              </h2>
            </div>
            <span class="inline-flex items-center gap-2 px-space-md py-1 bg-surface-container text-on-primary-container font-code-metric text-code-metric rounded-full w-fit">
              <span class="w-2 h-2 rounded-full bg-secondary"></span>
              Étalonnage quotidien certifié
            </span>
          </div>

          <div v-if="telemetry.chartLots?.length" class="w-full bg-surface-container-low/60 p-space-md rounded-xl">
            <div class="flex items-center justify-between mb-2 text-on-surface-variant font-label-sm text-label-sm">
              <span>{{ telemetry.chartTitle }}</span>
              <span v-if="telemetry.uncertaintyLabel" class="font-code-metric text-code-metric text-primary tabular-nums">
                {{ telemetry.uncertaintyLabel }}
              </span>
            </div>
            <svg class="w-full h-32 overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 120">
              <line class="text-on-surface" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.08" x1="0" x2="600" y1="20" y2="20" />
              <line class="text-on-surface" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.08" x1="0" x2="600" y1="60" y2="60" />
              <line class="text-on-surface" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.08" x1="0" x2="600" y1="100" y2="100" />
              <path class="text-secondary" d="M0,85 Q75,60 150,75 T300,45 T450,55 T600,35 L600,120 L0,120 Z" fill="currentColor" fill-opacity="0.08" />
              <path class="text-secondary" d="M0,85 Q75,60 150,75 T300,45 T450,55 T600,35" fill="none" stroke="currentColor" stroke-width="3" />
              <circle cx="150" cy="75" fill="#006a61" r="4" />
              <circle cx="300" cy="45" fill="#006a61" r="4" />
              <circle cx="450" cy="55" fill="#006a61" r="4" />
              <circle cx="600" cy="35" fill="#000922" r="5" stroke="#86f2e4" stroke-width="2" />
            </svg>
            <div class="flex justify-between text-on-surface-variant font-code-metric text-[11px] mt-2 overflow-x-auto gap-2">
              <span
                v-for="(lot, lIdx) in telemetry.chartLots"
                :key="lot"
                :class="lIdx === telemetry.chartLots.length - 1 ? 'text-secondary font-bold' : ''"
              >
                {{ lot }}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-space-sm mt-space-md tabular-nums">
            <div v-for="m in telemetry.metrics" :key="m.label" class="p-space-sm bg-surface-container rounded">
              <span class="block font-label-sm text-label-sm text-on-surface-variant">{{ m.label }}</span>
              <span class="font-headline-sm text-headline-sm text-primary">{{ m.value }}</span>
              <span class="block font-label-sm text-label-sm text-secondary">{{ m.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Protocol Filter Switcher -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-lg w-full">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-high p-space-md rounded-xl">
        <div class="space-y-1">
          <h2 class="font-headline-sm text-headline-sm text-primary">Catalogue Détaillé des Fiches Méthodes</h2>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            Cliquez sur un domaine pour filtrer les protocoles opératoires et critères industriels.
          </p>
        </div>

        <div class="flex flex-wrap gap-1.5 p-1 bg-surface-container-lowest rounded-lg shadow-sm">
          <button
            v-for="btn in filterButtons"
            :key="btn.key"
            type="button"
            class="px-space-md py-1.5 rounded font-label-md text-label-md transition-all"
            :class="
              activeFilter === btn.key
                ? 'bg-primary text-on-primary font-semibold'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
            "
            @click="activeFilter = btn.key"
          >
            {{ btn.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Protocol Cards Grid -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-3xl w-full">
      <div v-if="loading && !labProtocols.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
        <div v-for="n in 3" :key="n" class="h-72 rounded-xl bg-surface-container-lowest animate-pulse border border-outline-variant/20"></div>
      </div>

      <div v-else-if="filteredProtocols.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
        <div
          v-for="protocol in filteredProtocols"
          :key="protocol.id"
          class="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all p-space-lg flex flex-col justify-between border border-outline-variant/30"
        >
          <div class="space-y-space-md">
            <div class="flex items-center justify-between">
              <span class="font-code-metric text-code-metric text-secondary font-bold">{{ protocol.code }}</span>
              <span
                v-if="protocol.badge"
                class="px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface-container text-on-primary-container"
              >
                {{ protocol.badge }}
              </span>
            </div>
            <div>
              <h3 class="font-headline-sm text-headline-sm text-primary">{{ protocol.title }}</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant mt-1">{{ protocol.description }}</p>
            </div>
            <div v-if="protocol.metadata?.rows?.length" class="space-y-2 pt-space-xs font-body-sm text-body-sm">
              <div
                v-for="row in protocol.metadata.rows"
                :key="row.label"
                class="flex items-start gap-2 bg-surface-container-low p-2 rounded"
              >
                <span class="material-symbols-outlined text-[18px] text-secondary shrink-0">{{ row.icon || 'science' }}</span>
                <div>
                  <strong class="text-primary font-semibold">{{ row.label }}</strong> {{ row.value }}
                </div>
              </div>
            </div>
          </div>

          <div class="mt-space-lg pt-space-sm flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm border-t border-surface-container">
            <span class="flex items-center gap-1 text-secondary font-semibold">
              <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {{ protocol.footer_tag || protocol.category }}
            </span>
            <button
              type="button"
              class="text-primary hover:text-secondary font-label-md text-label-md flex items-center gap-1 font-semibold"
              @click="selectedProtocol = protocol"
            >
              <span>Fiche Détail</span>
              <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div
        v-else
        class="bg-surface-container-lowest rounded-xl p-space-xl text-center border border-outline-variant/30 text-on-surface-variant font-body-md"
      >
        Aucun protocole de laboratoire publié dans cette catégorie pour le moment.
      </div>
    </section>

    <!-- Skills Breakdown Matrix -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-3xl w-full">
      <div class="bg-surface-container-lowest rounded-xl p-space-lg md:p-space-xl shadow-sm space-y-space-xl border border-outline-variant/30">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div class="space-y-1">
            <span class="font-label-md text-label-md uppercase tracking-wider text-secondary font-bold">
              Niveau d'Autonomie Opérationnelle
            </span>
            <h2 class="font-headline-lg text-headline-lg text-primary">Spectre Technique Maîtrisé en Usine</h2>
          </div>
          <p class="text-on-surface-variant font-body-sm text-body-sm max-w-md">
            Chaque barre quantifie le volume d'essais conduits avec succès en usine et la maîtrise autonome sans
            supervision requise.
          </p>
        </div>

        <div v-if="skillBars.length" class="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
          <div class="space-y-space-lg">
            <div v-for="skill in leftSkills" :key="skill.id" class="space-y-1">
              <div class="flex justify-between gap-2 font-label-md text-label-md">
                <span class="text-primary font-semibold">{{ skill.title }}</span>
                <span class="text-secondary font-code-metric text-code-metric font-bold shrink-0 tabular-nums">
                  {{ skill.level_label }}
                </span>
              </div>
              <div class="w-full bg-surface-container h-2.5 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-1000"
                  :class="skill.bar_color || 'bg-primary'"
                  :style="{ width: `${skill.percent ?? 0}%` }"
                ></div>
              </div>
              <span class="block text-on-surface-variant font-body-sm text-[12px]">{{ skill.description }}</span>
            </div>
          </div>

          <div class="space-y-space-lg">
            <div v-for="skill in rightSkills" :key="skill.id" class="space-y-1">
              <div class="flex justify-between gap-2 font-label-md text-label-md">
                <span class="text-primary font-semibold">{{ skill.title }}</span>
                <span class="text-secondary font-code-metric text-code-metric font-bold shrink-0 tabular-nums">
                  {{ skill.level_label }}
                </span>
              </div>
              <div class="w-full bg-surface-container h-2.5 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-1000"
                  :class="skill.bar_color || 'bg-secondary'"
                  :style="{ width: `${skill.percent ?? 0}%` }"
                ></div>
              </div>
              <span class="block text-on-surface-variant font-body-sm text-[12px]">{{ skill.description }}</span>
            </div>
          </div>
        </div>

        <p v-else class="font-body-sm text-body-sm text-on-surface-variant text-center py-space-md">
          Aucune compétence technique publiée pour le moment.
        </p>
      </div>
    </section>

    <!-- Laboratory Instrumentation Showcase -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-3xl w-full">
      <div class="space-y-space-md mb-space-xl">
        <div class="flex items-center gap-2 text-secondary font-label-md text-label-md uppercase tracking-wider font-semibold">
          <span class="material-symbols-outlined text-[18px]">precision_manufacturing</span>
          Parc d'Instruments &amp; Métrologie
        </div>
        <h2 class="font-headline-lg text-headline-lg text-primary">
          Équipements de Haute Précision Calibrés au Quotidien
        </h2>
      </div>

      <div v-if="labInstruments.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
        <div
          v-for="inst in labInstruments"
          :key="inst.id"
          class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between border border-outline-variant/30"
        >
          <div>
            <div class="w-full h-44 rounded-lg overflow-hidden relative mb-space-md bg-surface-container flex items-center justify-center">
              <img v-if="inst.image_url" :src="inst.image_url" :alt="inst.title" class="w-full h-full object-cover" />
              <span v-else class="material-symbols-outlined text-[42px] text-outline">{{ inst.icon || 'biotech' }}</span>
              <span
                v-if="inst.badge"
                class="absolute top-2 right-2 px-2 py-0.5 bg-primary text-on-primary font-code-metric text-[11px] rounded"
              >
                {{ inst.badge }}
              </span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary">{{ inst.title }}</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mt-1">{{ inst.description }}</p>
          </div>
          <div v-if="inst.status_label" class="mt-space-md pt-space-xs text-secondary font-label-sm text-label-sm font-semibold flex items-center gap-1">
            <span class="material-symbols-outlined text-[16px]">check_circle</span>
            <span>{{ inst.status_label }}</span>
          </div>
        </div>
      </div>

      <div
        v-else
        class="bg-surface-container-lowest rounded-xl p-space-xl text-center border border-outline-variant/30 text-on-surface-variant font-body-sm"
      >
        Aucun instrument de laboratoire publié pour le moment.
      </div>
    </section>

    <!-- HACCP Commitment Callout -->
    <section class="max-w-7xl mx-auto px-margin-mobile md:px-margin pb-space-3xl w-full">
      <div class="relative bg-primary text-on-primary rounded-xl p-space-xl md:p-space-2xl overflow-hidden shadow-lg">
        <div class="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary opacity-20 blur-3xl pointer-events-none"></div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
          <div class="lg:col-span-8 space-y-space-md">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high/15 rounded-full text-secondary-fixed font-code-metric text-code-metric">
              <span class="material-symbols-outlined text-[18px]">verified_user</span>
              Engagement Qualité Sans Compromis
            </div>
            <h2 class="font-headline-lg text-headline-lg text-on-primary">
              Sécurité Sanitaire HACCP, Hygiène Industrielle &amp; Traçabilité TOTALE
            </h2>
            <p class="font-body-md text-body-md text-surface-container-high max-w-2xl">
              « La rigueur d'un laboratoire ne réside pas seulement dans la manipulation d'instruments sophistiqués, mais
              dans la discipline inébranlable avec laquelle chaque donnée est consignée, vérifiée et transformée en
              garantie pour la santé publique. »
            </p>
            <div class="flex flex-wrap items-center gap-space-md pt-space-xs font-label-md text-label-md text-surface-container-lowest">
              <span class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[18px] text-secondary-fixed">check</span>
                Pratiques BPL certifiées
              </span>
              <span class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[18px] text-secondary-fixed">check</span>
                Respect des 7 principes HACCP
              </span>
              <span class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[18px] text-secondary-fixed">check</span>
                Réactivité immédiate sur non-conformité
              </span>
            </div>
          </div>

          <div class="lg:col-span-4 flex flex-col gap-space-sm">
            <a
              v-if="profile?.email"
              class="w-full text-center py-3.5 px-space-lg bg-secondary text-on-secondary rounded-lg font-label-lg text-label-lg font-semibold hover:bg-secondary/90 transition-all shadow-md"
              :href="`mailto:${profile.email}?subject=Demande%20d%27expertise%20Laboratoire%20Qualit%C3%A9`"
            >
              Solliciter cette expertise
            </a>
            <button
              type="button"
              class="w-full text-center py-3.5 px-space-lg bg-surface-container-high/15 hover:bg-surface-container-high/25 text-on-primary rounded-lg font-label-lg text-label-lg font-semibold transition-all flex items-center justify-center gap-2"
              @click="triggerMethodExport"
            >
              <span class="material-symbols-outlined text-[18px]">description</span>
              <span>Imprimer / Exporter les Fiches (PDF)</span>
            </button>
            <p v-if="exportNotice" class="font-code-metric text-code-metric text-secondary-fixed text-center">
              Fenêtre d'impression PDF ouverte pour les {{ labProtocols.length }} fiches BPL.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Protocol Detail Modal -->
    <Teleport to="body">
      <div
        v-if="selectedProtocol"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-space-md"
        @click.self="selectedProtocol = null"
      >
        <div
          class="bg-surface-container-lowest rounded-xl max-w-2xl w-full p-space-lg md:p-space-xl shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          <button
            type="button"
            class="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-1 rounded-lg hover:bg-surface-container"
            @click="selectedProtocol = null"
          >
            <span class="material-symbols-outlined text-[24px]">close</span>
          </button>

          <div class="space-y-space-md pr-6">
            <div class="flex items-center gap-2">
              <span
                v-if="selectedProtocol.code"
                class="px-2 py-0.5 bg-surface-container font-code-metric text-code-metric text-secondary font-bold rounded"
              >
                {{ selectedProtocol.code }}
              </span>
              <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Protocole Officiel
              </span>
            </div>

            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ selectedProtocol.metadata?.modalTitle || selectedProtocol.title }}
            </h3>

            <div v-if="selectedProtocol.metadata?.objective" class="bg-surface-container-low p-space-md rounded-lg">
              <strong class="block font-label-md text-label-md text-primary mb-1">Objectif Industriel :</strong>
              <p class="font-body-sm text-body-sm text-on-surface-variant">{{ selectedProtocol.metadata.objective }}</p>
            </div>

            <div v-if="selectedProtocol.metadata?.steps?.length" class="space-y-2">
              <h4 class="font-label-lg text-label-lg text-primary font-semibold">Mode Opératoire Chronologique :</h4>
              <ul class="space-y-2.5">
                <li
                  v-for="(step, idx) in selectedProtocol.metadata.steps"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <span
                    class="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container font-code-metric text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                  >
                    {{ idx + 1 }}
                  </span>
                  <span class="font-body-sm text-body-sm text-on-surface">{{ step }}</span>
                </li>
              </ul>
            </div>

            <div
              v-if="selectedProtocol.metadata?.safety"
              class="bg-surface-container p-space-md rounded-lg flex items-start gap-2.5 text-on-surface"
            >
              <span class="material-symbols-outlined text-secondary text-[20px] shrink-0">shield</span>
              <div class="font-body-sm text-body-sm">
                <strong class="font-semibold text-primary">Consignes de Sécurité &amp; BPL :</strong>
                {{ selectedProtocol.metadata.safety }}
              </div>
            </div>
          </div>

          <div class="mt-space-xl pt-space-md border-t border-surface-container flex items-center justify-between gap-4">
            <span class="font-code-metric text-code-metric text-secondary">Document certifié BPL</span>
            <button
              type="button"
              class="px-space-lg py-2 bg-primary hover:bg-primary-container text-on-primary rounded-lg font-label-md text-label-md font-semibold transition-colors"
              @click="selectedProtocol = null"
            >
              Fermer la Fiche
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
