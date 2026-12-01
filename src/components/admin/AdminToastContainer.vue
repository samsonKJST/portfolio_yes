<script setup>
import { useToast } from '../../composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="fixed bottom-4 right-4 z-[70] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2rem)] pointer-events-none">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        role="status"
        class="pointer-events-auto rounded-xl p-4 shadow-xl border flex items-start gap-3 transition-all"
        :class="
          toast.type === 'error'
            ? 'bg-error-container text-on-error-container border-error/30'
            : 'bg-surface-container-lowest text-on-surface border-secondary/40'
        "
      >
        <span
          class="material-symbols-outlined text-[22px] shrink-0"
          :class="toast.type === 'error' ? 'text-error' : 'text-secondary'"
        >
          {{ toast.type === 'error' ? 'error' : 'check_circle' }}
        </span>
        <div class="flex-1 min-w-0">
          <p class="font-label-lg text-label-lg font-semibold">{{ toast.title }}</p>
          <p class="font-body-sm text-body-sm opacity-90 break-words">{{ toast.message }}</p>
        </div>
        <button
          type="button"
          class="p-1 rounded hover:bg-surface-container transition-colors shrink-0"
          @click="removeToast(toast.id)"
        >
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  </Teleport>
</template>
