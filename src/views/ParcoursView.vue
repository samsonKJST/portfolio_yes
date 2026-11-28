<script setup>
import { ref } from 'vue'
import { profileInfo, academicBackground } from '../data/portfolioData'

const activeAnchor = ref('exp-solibra')

const timelineAnchors = [
  {
    id: 'exp-solibra',
    company: 'Solibra CI · Bouaflé',
    role: 'Technologue de Laboratoire',
    period: 'Juil. 2026 – En cours',
    activeDot: true
  },
  {
    id: 'exp-ballo',
    company: 'Ballo Ivoire Food · Riviera',
    role: 'Superviseur Prod. & Qualité',
    period: 'Oct. 2025 – Juil. 2026',
    activeDot: false
  },
  {
    id: 'exp-neti',
    company: 'NETI · Transformation',
    role: 'Stagiaire R&D Banane Plantain',
    period: 'Août 2024 – Avr. 2025',
    activeDot: false
  },
  {
    id: 'section-formation',
    company: 'Formation Académique',
    role: 'BTS IACC · Bac F7 Biochimie',
    period: '2013 – 2024',
    academic: true
  }
]

function scrollToSection(id) {
  activeAnchor.value = id
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="flex flex-col w-full">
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
            <span class="font-display-md text-headline-sm text-primary font-bold">3 Pôles</span>
          </div>
          <div class="px-space-md py-2 rounded-xl bg-surface-container-low flex flex-col items-start min-w-[110px]">
            <span class="font-code-metric text-code-metric text-outline uppercase">Conformité</span>
            <span class="font-display-md text-headline-sm text-secondary font-bold tabular-nums">99.8%</span>
          </div>
          <div class="px-space-md py-2 rounded-xl bg-surface-container-low flex flex-col items-start min-w-[110px]">
            <span class="font-code-metric text-code-metric text-outline uppercase">Filière</span>
            <span class="font-display-md text-headline-sm text-primary font-bold">IACC / F7</span>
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

            <nav class="space-y-2" aria-label="Repères chronologiques">
              <button
                v-for="item in timelineAnchors"
                :key="item.id"
                type="button"
                class="w-full text-left group flex items-start gap-3 p-3 rounded-lg transition-all"
                :class="
                  activeAnchor === item.id
                    ? 'bg-surface-container-high/60'
                    : 'hover:bg-surface-container-low'
                "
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
                <div class="flex flex-col">
                  <span class="font-headline-sm text-label-lg text-primary group-hover:text-secondary transition-colors">
                    {{ item.company }}
                  </span>
                  <span class="font-body-sm text-body-sm text-on-surface-variant">{{ item.role }}</span>
                  <span class="font-code-metric text-label-sm text-outline tabular-nums">{{ item.period }}</span>
                </div>
              </button>
            </nav>

            <div class="pt-space-md space-y-2">
              <span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                Domaines d'Intervention
              </span>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="domain in [
                    'Microbiologie',
                    'Dosage CO₂/O₂',
                    'HACCP',
                    'Traçabilité',
                    'Brix & pH-métrie',
                    'Hygiène CIP'
                  ]"
                  :key="domain"
                  class="px-2 py-1 bg-surface-container text-on-surface-variant rounded font-code-metric text-label-sm"
                >
                  {{ domain }}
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
                Respect rigoureux des cahiers de charges Solibra &amp; ISO 22000.
              </span>
            </div>
          </div>
        </aside>

        <!-- Right Main Column -->
        <div class="lg:col-span-8 space-y-space-2xl">
          <!-- EXPERIENCE 1: SOLIBRA CI -->
          <article
            id="exp-solibra"
            class="p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all space-y-space-lg relative overflow-hidden border border-outline-variant/30"
          >
            <div class="absolute -right-8 -top-8 w-32 h-32 bg-secondary-fixed/20 rounded-full blur-2xl pointer-events-none"></div>
            <div class="flex flex-wrap items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-md">
                <div class="w-16 h-16 rounded-xl overflow-hidden bg-surface-container shadow-sm shrink-0 flex items-center justify-center">
                  <img alt="Solibra Qualité Logo" class="w-full h-full object-contain p-1" :src="profileInfo.solibraLogoUrl" />
                </div>
                <div class="flex flex-col">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h2 class="font-headline-md text-headline-md text-primary">Technologue de Laboratoire</h2>
                    <span class="px-2.5 py-0.5 rounded-full bg-secondary-fixed/50 text-secondary font-label-md text-label-md font-semibold">
                      Poste Actif
                    </span>
                  </div>
                  <span class="font-headline-sm text-label-lg text-on-surface-variant font-medium">
                    Solibra CI · CDD
                  </span>
                  <div class="flex items-center gap-2 mt-1 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                    <span>Juil. 2026 – Aujourd'hui</span>
                    <span class="text-outline-variant">•</span>
                    <span>5 mois</span>
                  </div>
                  <div class="flex items-center gap-2 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    <span>Bouaflé, Sassandra-Marahoué, Côte d'Ivoire · Sur site</span>
                  </div>
                </div>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-code-metric text-label-sm font-semibold flex items-center gap-1.5 self-start">
                <span class="material-symbols-outlined text-[16px] text-secondary">verified</span>
                <span>REF: SOL-BFL-LAB</span>
              </div>
            </div>

            <div class="space-y-space-sm">
              <span class="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-secondary">science</span>
                Missions Spécifiques &amp; Analyses Opérationnelles
              </span>
              <p class="font-body-md text-body-md text-on-surface-variant">
                Exécution des protocoles rigoureux de contrôle qualité sur la chaîne de production des boissons gazeuses
                et brassicoles au sein du site industriel de Bouaflé :
              </p>
              <ul class="space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Analyses physico-chimiques complètes :</strong> Mesure automatisée et manuelle du Brix,
                    densité relative, turbidité, stabilité colloïdale et acidité titrable.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Contrôle des gaz dissous :</strong> Suivi spectrophotométrique et capteurs en ligne des taux
                    de CO₂ et d'oxygène résiduel (O₂) pour garantir la fraîcheur et la conformité gustative.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Microbiologie de routine :</strong> Dénombrement sur milieux sélectifs des germes totaux,
                    levures et moisissures ; validation stérile des soutireuses et rinseuses.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Surveillance métrologique :</strong> Étalonnage journalier des pH-mètres, réfractomètres et
                    thermomètres certifiés.
                  </span>
                </li>
              </ul>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-space-sm p-space-md rounded-xl bg-surface-container-low tabular-nums">
              <div class="flex flex-col">
                <span class="font-code-metric text-label-sm text-outline uppercase">Tolérance CO₂</span>
                <span class="font-display-md text-headline-sm text-primary font-bold">±0.05 vol</span>
              </div>
              <div class="flex flex-col">
                <span class="font-code-metric text-label-sm text-outline uppercase">O₂ Résiduel</span>
                <span class="font-display-md text-headline-sm text-secondary font-bold">&lt; 30 ppb</span>
              </div>
              <div class="flex flex-col">
                <span class="font-code-metric text-label-sm text-outline uppercase">Prélèvements/J</span>
                <span class="font-display-md text-headline-sm text-primary font-bold">45+ Éch.</span>
              </div>
              <div class="flex flex-col">
                <span class="font-code-metric text-label-sm text-outline uppercase">Norme Audit</span>
                <span class="font-display-md text-headline-sm text-primary font-bold">FSSC 22000</span>
              </div>
            </div>

            <div class="flex items-center gap-2 flex-wrap pt-2">
              <span class="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">
                Compétences appliquées :
              </span>
              <span
                v-for="tag in ['Analyses de laboratoire', 'Dosage CO₂ / O₂', 'Spectrophotométrie', 'Hygiène Agro']"
                :key="tag"
                class="px-2.5 py-1 rounded bg-surface-container text-primary font-code-metric text-label-sm font-medium"
              >
                {{ tag }}
              </span>
            </div>
          </article>

          <!-- EXPERIENCE 2: BALLO IVOIRE FOOD -->
          <article
            id="exp-ballo"
            class="p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all space-y-space-lg border border-outline-variant/30"
          >
            <div class="flex flex-wrap items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-md">
                <div class="w-16 h-16 rounded-xl overflow-hidden bg-surface-container shadow-sm shrink-0 flex items-center justify-center">
                  <span class="material-symbols-outlined text-[36px] text-primary">factory</span>
                </div>
                <div class="flex flex-col">
                  <h2 class="font-headline-md text-headline-md text-primary">Superviseur Production et Qualité</h2>
                  <span class="font-headline-sm text-label-lg text-on-surface-variant font-medium">
                    Ballo Ivoire Food · Contrat en alternance
                  </span>
                  <div class="flex items-center gap-2 mt-1 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                    <span>Oct. 2025 – Juil. 2026</span>
                    <span class="text-outline-variant">•</span>
                    <span>10 mois</span>
                  </div>
                  <div class="flex items-center gap-2 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    <span>Riviera Palmeraie, Abidjan · Sur site</span>
                  </div>
                </div>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-code-metric text-label-sm font-semibold flex items-center gap-1.5 self-start">
                <span class="material-symbols-outlined text-[16px] text-secondary">inventory_2</span>
                <span>LIGNES: PÂTE &amp; CONCENTRÉ</span>
              </div>
            </div>

            <div class="space-y-space-xs">
              <span class="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                Produits sous supervision directe (Concentré de Tomate &amp; Pâte d'Arachide Ballo)
              </span>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md pt-2">
                <div class="relative rounded-xl overflow-hidden bg-surface-container shadow-sm group">
                  <img
                    alt="Ballo Ivoire Food Production - Pâte d'arachide et concentré de tomates"
                    class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGijsaI8e99QPaDAoE3DYqWg6ziq62qkneUANDxrD81QWEfc7R4UTCmsAkcZ5MMOhedCMEU6P_1QFJNiBLFiunc89V8S-wvvbF-s4g-N-h8o_RHCknmrttDRJuw-DYa9kdswm4DWHwfToM7-fva6E_xFvlV7jccud2poIGcnIXJOmd3jaJUabneL4zPo4lPCf9HA0sKRHfrSDGmtEeDnitbJRQwJdvJ8SOXP0ck5xvXsrFxAZv8q6G"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-md">
                    <div class="text-on-primary">
                      <span class="font-label-md text-label-md font-semibold text-secondary-fixed">
                        Contrôle Qualité Ligne Ballo
                      </span>
                      <p class="font-body-sm text-body-sm opacity-90">
                        Concentré de tomate double &amp; Pâte d'arachide pure
                      </p>
                    </div>
                  </div>
                </div>
                <div class="relative rounded-xl overflow-hidden bg-surface-container shadow-sm group">
                  <img
                    alt="Traçabilité et pasteurisation industrielle"
                    class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpntsy4TYhbHhyH6Iw7ngEQxqf_v64TYldxuHjA2LQb3G07tFS3vJJEwZkN3r5o9D8sDI3JK-dCy9Q4N1o6vS29j17EcknrZBvBW4wzQQAdeX-_TpXjAqR4cGqLlMqFTMrBVi3JjTcMjetgdZJdOB4AdGn51PmK3fmQHubUdXKZ2eb3Xrzl6PF0qTP30P7us6YQCCNthnzZlDBQYMjnRcN1y_TdtP5fzEBQqpKRDw"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-md">
                    <div class="text-on-primary">
                      <span class="font-label-md text-label-md font-semibold text-secondary-fixed">
                        Traçabilité &amp; Pasteurisation
                      </span>
                      <p class="font-body-sm text-body-sm opacity-90">
                        Validation thermique et étanchéité des sertissages
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="space-y-space-sm">
              <span class="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-secondary">task_alt</span>
                Responsabilités Opérationnelles &amp; Sanitation
              </span>
              <ul class="space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Traçabilité descendante et montante :</strong> Mise en œuvre d'une gestion documentaire sans
                    faille pour le suivi des lots de matières premières végétales, intrants et produits finis.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Hygiène et sanitation stricte (Plan Nettoyage &amp; Désinfection) :</strong> Supervision
                    directe de la désinfection des cuves de broyage, des pasteurisateurs tubulaires et des
                    conditionneuses.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Management terrain d'équipes de production :</strong> Encadrement des opérateurs sur les
                    bonnes pratiques d'hygiène (BPH) et respect des fiches de sécurité au travail.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Validation organoleptique et physico-chimique :</strong> Tests réguliers de viscosité
                    Bostwick, extrait sec, pH et recherche d'aflatoxines sur la pâte d'arachide.
                  </span>
                </li>
              </ul>
            </div>

            <div class="flex items-center gap-2 flex-wrap pt-2">
              <span class="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">
                Piliers techniques :
              </span>
              <span
                v-for="tag in [
                  'Traçabilité & gestion documentaire',
                  'Hygiène et sanitation',
                  'Supervision de ligne',
                  'Contrôle emballage & sertissage'
                ]"
                :key="tag"
                class="px-2.5 py-1 rounded bg-surface-container text-primary font-code-metric text-label-sm font-medium"
              >
                {{ tag }}
              </span>
            </div>
          </article>

          <!-- EXPERIENCE 3: NETI -->
          <article
            id="exp-neti"
            class="p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all space-y-space-lg border border-outline-variant/30"
          >
            <div class="flex flex-wrap items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-md">
                <div class="w-16 h-16 rounded-xl overflow-hidden bg-surface-container shadow-sm shrink-0 flex items-center justify-center p-2">
                  <img
                    alt="Logo Neti et Semoule de Banane Plantain"
                    class="w-full h-full object-contain"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC94bnrya-oxF2SG9NQRTaURMC6TfqZO3_TAefR31pAxrMY9FFlKdTa-GdPYptmonkgB7-_fvsszmvjOD3LoBhO7426bQTQqOaX5NSq7aPUzlYZ6CaU7pwBPulS0OIsmesun1OUuVwnP51PAcMrMNy93E_Zn5sPH5mPJEHNzRudxACKucCmrH4YCaVzdtG7-NNtQOxJNc6J6pskrzghDuvRsPnZRiYeDTMaoguBiYgPzPr6CbDylsr"
                  />
                </div>
                <div class="flex flex-col">
                  <h2 class="font-headline-md text-headline-md text-primary">
                    Stagiaire R&amp;D · Unité de Transformation
                  </h2>
                  <span class="font-headline-sm text-label-lg text-on-surface-variant font-medium">
                    NETI · Stage Professionnel
                  </span>
                  <div class="flex items-center gap-2 mt-1 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                    <span>Août 2024 – Avr. 2025</span>
                    <span class="text-outline-variant">•</span>
                    <span>9 mois</span>
                  </div>
                  <div class="flex items-center gap-2 font-body-sm text-body-sm text-outline">
                    <span class="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    <span>Abidjan, Côte d'Ivoire · Sur site</span>
                  </div>
                </div>
              </div>
              <div class="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-code-metric text-label-sm font-semibold flex items-center gap-1.5 self-start">
                <span class="material-symbols-outlined text-[16px] text-secondary">grain</span>
                <span>TRANSFORMATION LOCALE</span>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div class="p-space-md rounded-xl bg-surface-container-low flex flex-col justify-between space-y-space-sm">
                <div class="space-y-1">
                  <span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                    Produit Phare Conçu
                  </span>
                  <h3 class="font-headline-sm text-headline-sm text-primary">
                    Semoule de Banane Plantain Mûre NETI
                  </h3>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">
                    Optimisation du procédé de séchage thermo-contrôlé et de broyage pour obtenir une granulation stable
                    prête à l'emploi tout en préservant le profil aromatique naturel.
                  </p>
                </div>
                <div class="flex items-center gap-2 pt-2">
                  <span class="px-2 py-1 rounded bg-secondary-fixed/50 text-secondary font-code-metric text-label-sm">
                    Humidité ≤ 10%
                  </span>
                  <span class="px-2 py-1 rounded bg-surface-container text-primary font-code-metric text-label-sm">
                    Farine instantanée
                  </span>
                </div>
              </div>
              <div class="relative rounded-xl overflow-hidden bg-surface-container shadow-sm">
                <img
                  alt="Banc d'Essai R&D Banane Plantain"
                  class="w-full h-48 object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCITzaDD8U3fiD3l0RXJ_5PWeWuP6fe8RlOjgoiq7QST0nj-fbN3yX5V4ML0DLyP9bdcCK_Mk1Df1mDHQQAI7P06MNrW-MZasL5k4pT2jNW9wOuRfFZDsSgcJWAg0IRXiIDdUdy28jeW5KWe1D8ERRwInCktT6nZqpWFfuvNIn0faI2MO3EObv5oEkOiuPo5qoNLPRd93hboBhHE7Ihgu7Ffc1z9P8AqXY2_ANwCms"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent flex items-end p-space-sm">
                  <span class="text-on-primary font-label-sm text-label-sm font-medium">
                    Banc d'Essai R&amp;D Banane Plantain
                  </span>
                </div>
              </div>
            </div>

            <div class="space-y-space-sm">
              <span class="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-secondary">experiment</span>
                Activités Scientifiques Réalisées
              </span>
              <ul class="space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Production de la farine instantanée de banane :</strong> Ajustement des cinétiques de
                    déshydratation pour prévenir le brunissement enzymatique sans additifs chimiques.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Échantillonnage et conservation :</strong> Conduite des études de vieillissement accéléré et
                    évaluation de l'isotherme de sorption pour choisir le conditionnement barrière adéquat.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-secondary mt-1 shrink-0">check_circle</span>
                  <span>
                    <strong>Analyse granulométrique et microbiologique :</strong> Tamisage calibré et recherche de
                    contamination fongique pour assurer la conformité aux critères CODEX.
                  </span>
                </li>
              </ul>
            </div>

            <div class="flex items-center gap-2 flex-wrap pt-2">
              <span class="font-label-sm text-label-sm text-outline font-semibold uppercase tracking-wider">
                Compétences acquises :
              </span>
              <span
                v-for="tag in [
                  'Compétences en laboratoire',
                  'Production farine instantanée',
                  'Semoule de banane plantain',
                  'Tests de shelf-life'
                ]"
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

            <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div
                v-for="item in academicBackground"
                :key="item.title"
                class="p-space-lg rounded-xl bg-surface-container-low space-y-space-sm relative overflow-hidden"
              >
                <div class="flex items-center justify-between">
                  <span
                    class="font-code-metric text-label-sm font-bold px-2 py-0.5 rounded tabular-nums"
                    :class="
                      item.period.includes('2023')
                        ? 'text-secondary bg-secondary-fixed/50'
                        : 'text-primary bg-surface-container-highest'
                    "
                  >
                    {{ item.period }}
                  </span>
                  <span class="material-symbols-outlined text-secondary text-[20px]">{{ item.icon }}</span>
                </div>
                <h3 class="font-headline-sm text-headline-sm text-primary">{{ item.title }}</h3>
                <p class="font-body-sm text-body-sm text-secondary font-medium">{{ item.subtitle }}</p>
                <p class="font-body-sm text-body-sm text-on-surface-variant">{{ item.school }}</p>
                <div class="pt-2 text-outline font-body-sm text-body-sm">{{ item.details }}</div>
              </div>
            </div>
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
