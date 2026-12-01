<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Confirmer la suppression'
  },
  message: {
    type: String,
    default: 'Cette action est irréversible.'
  },
  confirmLabel: {
    type: String,
    default: 'Supprimer'
  },
  loading: {
    type: Boolean,
    default: false
  },
  danger: {
    type: Boolean,
    default: true
  }
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[65] bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="!loading && $emit('cancel')"
    >
      <div class="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/40 space-y-4">
        <div class="flex items-start gap-3">
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            :class="danger ? 'bg-error-container text-on-error-container' : 'bg-secondary-container text-on-secondary-container'"
          >
            <span class="material-symbols-outlined text-[22px]">
              {{ danger ? 'warning' : 'help' }}
            </span>
          </div>
          <div>
            <h3 class="font-headline-sm text-headline-sm text-primary">{{ title }}</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mt-1">{{ message }}</p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            :disabled="loading"
            class="px-4 py-2 rounded-lg bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-container-high transition-colors disabled:opacity-50"
            @click="$emit('cancel')"
          >
            Annuler
          </button>
          <button
            type="button"
            :disabled="loading"
            class="px-4 py-2 rounded-lg font-label-md text-label-md font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5"
            :class="danger ? 'bg-error text-on-error hover:bg-error/90' : 'bg-primary text-on-primary hover:bg-primary-container'"
            @click="$emit('confirm')"
          >
            <span v-if="loading" class="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>
            <span>{{ loading ? 'Traitement...' : confirmLabel }}</span>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
