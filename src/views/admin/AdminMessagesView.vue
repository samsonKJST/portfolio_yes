<script setup>
import { computed, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { messages, syncAfterWrite } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const activeFilter = ref('all')
const selectedMessage = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const filterTabs = computed(() => [
  { key: 'all', label: `Tous (${messages.value.length})` },
  { key: 'new', label: `Nouveaux (${messages.value.filter((m) => m.status === 'new').length})` },
  { key: 'read', label: `Lus (${messages.value.filter((m) => m.status === 'read').length})` },
  { key: 'archived', label: `Archivés (${messages.value.filter((m) => m.status === 'archived').length})` }
])

const filteredMessages = computed(() => {
  if (activeFilter.value === 'all') return messages.value
  return messages.value.filter((m) => m.status === activeFilter.value)
})

const statusStyles = {
  new: { label: 'Nouveau', class: 'bg-error-container text-on-error-container font-semibold' },
  read: { label: 'Lu', class: 'bg-secondary-container text-on-secondary-container' },
  archived: { label: 'Archivé', class: 'bg-surface-container text-outline' }
}

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function setStatus(msg, status) {
  try {
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', msg.id)
    if (error) throw error
    if (selectedMessage.value?.id === msg.id) {
      selectedMessage.value = { ...selectedMessage.value, status }
    }
    await syncAfterWrite()
    notifySuccess(status === 'read' ? 'Message marqué comme lu.' : 'Message archivé.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la mise à jour du statut.')
  }
}

async function openMessage(msg) {
  selectedMessage.value = msg
  if (msg.status === 'new') {
    await setStatus(msg, 'read')
  }
}

function askDelete(msg) {
  deletingItem.value = msg
  confirmOpen.value = true
}

async function confirmDelete() {
  if (!deletingItem.value) return
  deleting.value = true
  try {
    const { error } = await supabase.from('contact_messages').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    if (selectedMessage.value?.id === deletingItem.value.id) {
      selectedMessage.value = null
    }
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Message supprimé.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la suppression.')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="space-y-5">
    <div>
      <h2 class="font-headline-sm text-headline-sm text-primary">Messages de contact</h2>
      <p class="font-body-sm text-body-sm text-on-surface-variant">
        Consultez, marquez comme lus, archivez ou supprimez les messages reçus depuis le portfolio.
      </p>
    </div>

    <div class="flex flex-wrap gap-2 p-1.5 bg-surface-container-lowest rounded-xl border border-outline-variant/30 w-fit">
      <button
        v-for="tab in filterTabs"
        :key="tab.key"
        type="button"
        class="px-4 py-2 rounded-lg font-label-md text-label-md transition-colors"
        :class="
          activeFilter === tab.key
            ? 'bg-primary text-on-primary font-semibold'
            : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
        "
        @click="activeFilter = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="filteredMessages.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Expéditeur</th>
              <th class="px-4 py-3">Objet &amp; Aperçu</th>
              <th class="px-4 py-3">Origine / Date</th>
              <th class="px-4 py-3">Statut</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr
              v-for="msg in filteredMessages"
              :key="msg.id"
              class="hover:bg-surface-container-low/40"
              :class="msg.status === 'new' ? 'bg-secondary-fixed/10' : ''"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <span v-if="msg.status === 'new'" class="w-2.5 h-2.5 rounded-full bg-error shrink-0"></span>
                  <span class="font-semibold text-primary">{{ msg.sender_name }}</span>
                </div>
                <div class="text-[12px] text-on-surface-variant">{{ msg.email }}</div>
                <div v-if="msg.company" class="text-[11px] text-outline">{{ msg.company }}</div>
              </td>
              <td class="px-4 py-3 max-w-md">
                <div class="font-medium text-primary truncate">{{ msg.subject }}</div>
                <div class="text-[12px] text-on-surface-variant line-clamp-1">{{ msg.message }}</div>
              </td>
              <td class="px-4 py-3 text-[12px] text-outline whitespace-nowrap">
                <div class="uppercase font-code-metric">{{ msg.source_page }}</div>
                <div>{{ formatDate(msg.created_at) }}</div>
              </td>
              <td class="px-4 py-3">
                <span
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px]"
                  :class="statusStyles[msg.status]?.class || 'bg-surface-container'"
                >
                  {{ statusStyles[msg.status]?.label || msg.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm font-semibold"
                  @click="openMessage(msg)"
                >
                  Lire
                </button>
                <button
                  v-if="msg.status !== 'read'"
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-sm font-semibold"
                  @click="setStatus(msg, 'read')"
                >
                  Lu
                </button>
                <button
                  v-if="msg.status !== 'archived'"
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-label-sm font-semibold"
                  @click="setStatus(msg, 'archived')"
                >
                  Archiver
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(msg)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucun message dans cette vue.
      </div>
    </div>

    <!-- Modal lecture message -->
    <Teleport to="body">
      <div
        v-if="selectedMessage"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="selectedMessage = null"
      >
        <div class="bg-surface-container-lowest rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-outline-variant/40 space-y-4">
          <div class="flex items-start justify-between gap-3 border-b border-surface-container pb-3">
            <div>
              <span class="font-code-metric text-[11px] uppercase text-secondary font-semibold">
                Page : {{ selectedMessage.source_page }} · {{ formatDate(selectedMessage.created_at) }}
              </span>
              <h3 class="font-headline-sm text-headline-sm text-primary mt-0.5">{{ selectedMessage.subject }}</h3>
            </div>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="selectedMessage = null">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-surface-container-low text-body-sm">
            <div>
              <span class="text-outline text-[11px] uppercase block">Expéditeur</span>
              <strong class="text-primary">{{ selectedMessage.sender_name }}</strong>
              <span v-if="selectedMessage.company" class="block text-on-surface-variant">{{ selectedMessage.company }}</span>
            </div>
            <div>
              <span class="text-outline text-[11px] uppercase block">Coordonnées</span>
              <a :href="`mailto:${selectedMessage.email}`" class="text-secondary font-medium hover:underline block">
                {{ selectedMessage.email }}
              </a>
              <span v-if="selectedMessage.phone" class="text-on-surface-variant block">{{ selectedMessage.phone }}</span>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-surface-container-low/50 border border-outline-variant/30 whitespace-pre-wrap font-body-md text-body-md text-on-surface">
            {{ selectedMessage.message }}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-surface-container">
            <a
              :href="`mailto:${selectedMessage.email}?subject=${encodeURIComponent('Re: ' + selectedMessage.subject)}`"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-on-secondary font-label-md font-semibold"
            >
              <span class="material-symbols-outlined text-[18px]">reply</span>
              <span>Répondre par email</span>
            </a>

            <div class="flex items-center gap-2">
              <button
                v-if="selectedMessage.status !== 'archived'"
                type="button"
                class="px-4 py-2 rounded-lg bg-surface-container-high text-primary font-label-md font-semibold"
                @click="setStatus(selectedMessage, 'archived')"
              >
                Archiver
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-lg bg-error-container text-on-error-container font-label-md font-semibold"
                @click="askDelete(selectedMessage)"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <ConfirmDialog
      :open="confirmOpen"
      :loading="deleting"
      title="Supprimer ce message ?"
      :message="`Le message de « ${deletingItem?.sender_name || ''} » sera définitivement supprimé.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
