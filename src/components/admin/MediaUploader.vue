<script setup>
import { computed, ref } from 'vue'
import { extractStoragePathFromUrl, removeMediaByUrl, uploadMediaFile } from '../../composables/useMediaStorage'
import { useToast } from '../../composables/useToast'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: 'Média / Image'
  },
  folder: {
    type: String,
    default: 'general'
  },
  accept: {
    type: String,
    default: 'image/*'
  },
  hint: {
    type: String,
    default: 'JPG, PNG, WebP, SVG (max 5 Mo) ou URL directe.'
  }
})

const emit = defineEmits(['update:modelValue'])

const { notifySuccess, notifyError } = useToast()
const fileInput = ref(null)
const uploading = ref(false)
const deleting = ref(false)

const isPdf = computed(() => String(props.modelValue || '').toLowerCase().endsWith('.pdf'))
const isStorageFile = computed(() => Boolean(extractStoragePathFromUrl(props.modelValue)))

function openPicker() {
  fileInput.value?.click()
}

async function onFileSelected(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  uploading.value = true
  const previousUrl = props.modelValue
  try {
    const { publicUrl } = await uploadMediaFile(file, props.folder)
    emit('update:modelValue', publicUrl)
    if (previousUrl && extractStoragePathFromUrl(previousUrl)) {
      await removeMediaByUrl(previousUrl).catch(() => {})
    }
    notifySuccess('Fichier importé dans Supabase Storage.')
  } catch (err) {
    notifyError(err?.message || "Impossible d'importer le fichier.")
  } finally {
    uploading.value = false
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}

async function handleClear() {
  if (!props.modelValue) return
  deleting.value = true
  try {
    if (isStorageFile.value) {
      await removeMediaByUrl(props.modelValue)
      notifySuccess('Fichier supprimé de Supabase Storage.')
    }
    emit('update:modelValue', '')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la suppression du fichier.')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="space-y-2">
    <label class="block font-label-md text-label-md text-primary font-semibold">
      {{ label }}
    </label>

    <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-surface-container-low p-3 rounded-xl border border-outline-variant/40">
      <div class="w-20 h-20 rounded-lg bg-surface-container overflow-hidden flex items-center justify-center shrink-0 border border-outline-variant/30">
        <template v-if="modelValue && !isPdf">
          <img :src="modelValue" :alt="label" class="w-full h-full object-cover" />
        </template>
        <template v-else-if="modelValue && isPdf">
          <span class="material-symbols-outlined text-[32px] text-secondary">picture_as_pdf</span>
        </template>
        <template v-else>
          <span class="material-symbols-outlined text-[28px] text-outline">image</span>
        </template>
      </div>

      <div class="flex-1 w-full space-y-2 min-w-0">
        <input
          :value="modelValue"
          type="text"
          placeholder="https://... ou /images/..."
          class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary"
          @input="$emit('update:modelValue', $event.target.value)"
        />

        <div class="flex flex-wrap items-center gap-2">
          <input ref="fileInput" type="file" :accept="accept" class="hidden" @change="onFileSelected" />
          <button
            type="button"
            :disabled="uploading || deleting"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold transition-colors disabled:opacity-60"
            @click="openPicker"
          >
            <span class="material-symbols-outlined text-[16px]">
              {{ uploading ? 'progress_activity' : 'upload' }}
            </span>
            <span>{{ uploading ? 'Envoi...' : modelValue ? 'Remplacer' : 'Importer un fichier' }}</span>
          </button>

          <button
            v-if="modelValue"
            type="button"
            :disabled="uploading || deleting"
            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            @click="handleClear"
          >
            <span class="material-symbols-outlined text-[16px]">delete</span>
            <span>{{ isStorageFile ? 'Supprimer du Storage' : 'Effacer' }}</span>
          </button>
        </div>

        <p class="font-code-metric text-[11px] text-on-surface-variant">{{ hint }}</p>
      </div>
    </div>
  </div>
</template>
