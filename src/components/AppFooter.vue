<script setup>
import { profileInfo } from '../data/portfolioData'
</script>

<template>
  <footer class="w-full bg-surface-container-lowest border-t border-outline-variant/40 mt-space-2xl xl:mt-space-3xl pb-20 xl:pb-0">
    <div class="max-w-7xl mx-auto px-margin-mobile md:px-margin py-space-2xl">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-space-xl">
        <div class="md:col-span-5 space-y-space-md">
          <div class="flex items-center gap-space-sm">
            <div
              class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary font-headline-sm text-headline-sm"
            >
              {{ profileInfo.initials }}
            </div>
            <span class="font-headline-sm text-headline-sm text-primary">{{ profileInfo.fullName }}</span>
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Technologue de Laboratoire et Spécialiste Contrôle Qualité Agroalimentaire (Solibra, Ballo Ivoire Food).
            Passionné par l'intersection entre rigueur biochimique, modélisation digitale, design analytique et trading
            quantitatif.
          </p>
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
            <span class="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
              Disponible pour missions &amp; consultations R&amp;D
            </span>
          </div>
        </div>

        <div class="md:col-span-3 space-y-space-md">
          <h4 class="font-label-lg text-label-lg uppercase tracking-wider text-primary">Navigation Rapide</h4>
          <ul class="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
            <li>
              <RouterLink class="hover:text-secondary transition-colors" to="/">
                À propos de l'expertise
              </RouterLink>
            </li>
            <li>
              <RouterLink class="hover:text-secondary transition-colors" to="/parcours-experiences">
                Parcours Solibra &amp; Ballo Food
              </RouterLink>
            </li>
            <li>
              <RouterLink class="hover:text-secondary transition-colors" to="/competences-laboratoire">
                Normes HACCP &amp; Microbiologie
              </RouterLink>
            </li>
            <li>
              <RouterLink class="hover:text-secondary transition-colors" to="/innovations-projets">
                Innovations &amp; Protocoles Digitaux
              </RouterLink>
            </li>
            <li>
              <RouterLink class="hover:text-secondary transition-colors" to="/innovations-projets#certifications">
                Certifications Officielles
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="md:col-span-4 space-y-space-md">
          <h4 class="font-label-lg text-label-lg uppercase tracking-wider text-primary">
            Coordonnées Professionnelles
          </h4>
          <div class="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
            <div class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-secondary shrink-0">location_on</span>
              <span>{{ profileInfo.location }}</span>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-secondary shrink-0">call</span>
              <a class="hover:text-secondary transition-colors" href="tel:+2250503392042">
                {{ profileInfo.phonePrimary }}
              </a>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-secondary shrink-0">mail</span>
              <a class="hover:text-secondary transition-colors" :href="`mailto:${profileInfo.email}`">
                {{ profileInfo.email }}
              </a>
            </div>
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-secondary shrink-0">verified_user</span>
              <span>Conformité ISO 22000 &amp; Hygiène QHSE</span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="pt-space-xl mt-space-xl border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant"
      >
        <span class="font-label-sm text-label-sm">
          © 2026 {{ profileInfo.fullName }}. Tous droits réservés.
        </span>
        <div class="flex items-center gap-space-lg font-label-sm text-label-sm">
          <span class="font-code-metric text-code-metric text-outline">CALIBRATED PRECISION UI</span>
          <span>Côte d'Ivoire</span>
        </div>
      </div>
    </div>
  </footer>
</template>
