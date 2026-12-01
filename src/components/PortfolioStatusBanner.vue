<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: null
  },
  empty: {
    type: Boolean,
    default: false
  },
  emptyMessage: {
    type: String,
    default: 'Aucune donnée publiée pour le moment.'
  }
})

defineEmits(['retry'])
</script>

<template>
  <div v-if="error" class="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-md w-full">
    <div
      class="bg-error-container text-on-error-container rounded-xl p-space-md flex flex-wrap items-center justify-between gap-space-md border border-error/20 shadow-sm"
    >
      <div class="flex items-center gap-3">
        <span class="material-symbols-outlined text-[22px] shrink-0">error</span>
        <div>
          <p class="font-label-lg text-label-lg font-semibold">Erreur de chargement Supabase</p>
          <p class="font-body-sm text-body-sm opacity-90">{{ error }}</p>
        </div>
      </div>
      <button
        type="button"
        class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors"
        @click="$emit('retry')"
      >
        Réessayer
      </button>
    </div>
  </div>

  <div v-else-if="loading" class="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-md w-full">
    <div class="bg-surface-container-low rounded-xl p-space-md flex items-center gap-3 text-on-surface-variant">
      <span class="material-symbols-outlined text-[20px] text-secondary animate-spin">progress_activity</span>
      <span class="font-code-metric text-code-metric uppercase tracking-wider">
        Synchronisation des données avec Supabase...
      </span>
    </div>
  </div>

  <div v-else-if="empty" class="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-space-md w-full">
    <div class="bg-surface-container-lowest rounded-xl p-space-lg border border-outline-variant/40 text-center space-y-2">
      <span class="material-symbols-outlined text-[28px] text-secondary">database</span>
      <p class="font-headline-sm text-headline-sm text-primary">{{ emptyMessage }}</p>
      <p class="font-body-sm text-body-sm text-on-surface-variant">
        Les contenus publiés depuis l'espace administrateur apparaîtront automatiquement ici.
      </p>
    </div>
  </div>
</template>
