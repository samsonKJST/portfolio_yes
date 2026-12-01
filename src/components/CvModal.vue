<script setup>
import { usePortfolioData } from '../composables/usePortfolioData'

defineProps({
  open: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const { profile } = usePortfolioData()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 bg-primary/70 backdrop-blur-sm flex items-center justify-center p-space-md"
      @click.self="$emit('close')"
    >
      <div
        class="bg-surface-container-lowest rounded-xl max-w-3xl w-full p-space-lg md:p-space-xl shadow-2xl relative max-h-[90vh] flex flex-col gap-space-md"
      >
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-2.5">
            <span class="px-2.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-code-metric text-code-metric font-semibold">
              CV OFFICIEL
            </span>
            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ profile?.full_name || 'Curriculum Vitae' }}
            </h3>
          </div>
          <button
            type="button"
            class="text-on-surface-variant hover:text-primary p-1.5 rounded-lg hover:bg-surface-container transition-colors"
            @click="$emit('close')"
          >
            <span class="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        <div class="flex-1 overflow-y-auto custom-scrollbar rounded-xl bg-surface-container-low p-2 border border-outline-variant/40">
          <img
            v-if="profile?.cv_image_url"
            :src="profile.cv_image_url"
            :alt="`CV ${profile.full_name}`"
            class="w-full h-auto rounded-lg shadow-sm object-contain mx-auto"
          />
          <div v-else class="py-16 text-center text-on-surface-variant font-body-sm text-body-sm">
            Aucun document CV n'est actuellement publié.
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-space-sm pt-2">
          <span class="font-code-metric text-code-metric text-on-surface-variant">
            Format haute résolution • Mis à jour
          </span>
          <div class="flex items-center gap-space-sm">
            <button
              type="button"
              class="px-space-md py-2 rounded-lg bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-container-high transition-colors"
              @click="$emit('close')"
            >
              Fermer
            </button>
            <a
              v-if="profile?.cv_image_url"
              :href="profile.cv_image_url"
              download="CV-Diomande-Massa-Jean-Yves.jpg"
              class="inline-flex items-center gap-2 px-space-lg py-2 bg-primary hover:bg-primary-container text-on-primary rounded-lg font-label-lg text-label-lg transition-all shadow-sm"
            >
              <span class="material-symbols-outlined text-[18px]">download</span>
              <span>Enregistrer le CV</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
