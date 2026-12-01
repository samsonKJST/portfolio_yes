<script setup>
import { reactive, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { certifications, syncAfterWrite, ensureProfileId } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const form = reactive({
  code: '',
  title: '',
  issuer: '',
  description: '',
  meta_label: 'Domaine',
  meta_value: '',
  issued_at: '',
  credential_url: '',
  icon: 'workspace_premium',
  is_highlighted: false,
  display_order: 0,
  is_published: true
})

function openCreate() {
  editingId.value = null
  form.code = ''
  form.title = ''
  form.issuer = ''
  form.description = ''
  form.meta_label = 'Domaine'
  form.meta_value = ''
  form.issued_at = ''
  form.credential_url = ''
  form.icon = 'workspace_premium'
  form.is_highlighted = false
  form.display_order = certifications.value.length + 1
  form.is_published = true
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.code = item.code || ''
  form.title = item.title || ''
  form.issuer = item.issuer || ''
  form.description = item.description || ''
  form.meta_label = item.meta_label || 'Domaine'
  form.meta_value = item.meta_value || ''
  form.issued_at = item.issued_at || ''
  form.credential_url = item.credential_url || ''
  form.icon = item.icon || 'workspace_premium'
  form.is_highlighted = Boolean(item.is_highlighted)
  form.display_order = item.display_order ?? 0
  form.is_published = Boolean(item.is_published)
  modalOpen.value = true
}

async function saveCertification() {
  if (!form.code.trim() || !form.title.trim()) {
    notifyError('Le code et le nom de la certification sont obligatoires.')
    return
  }

  saving.value = true
  try {
    const profileId = await ensureProfileId()
    const payload = {
      profile_id: profileId,
      code: form.code.trim().toUpperCase(),
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      description: form.description.trim(),
      meta_label: form.meta_label.trim() || 'Domaine',
      meta_value: form.meta_value.trim(),
      issued_at: form.issued_at || null,
      credential_url: form.credential_url.trim(),
      icon: form.icon.trim() || 'workspace_premium',
      is_highlighted: Boolean(form.is_highlighted),
      display_order: Math.max(0, Number(form.display_order) || 0),
      is_published: Boolean(form.is_published)
    }

    if (editingId.value) {
      const { error } = await supabase.from('certifications').update(payload).eq('id', editingId.value)
      if (error) throw error
    } else {
      const { error } = await supabase.from('certifications').insert([payload])
      if (error) throw error
    }

    await syncAfterWrite()
    modalOpen.value = false
    notifySuccess(editingId.value ? 'Certification mise à jour.' : 'Certification ajoutée.')
  } catch (err) {
    notifyError(err?.message || "Erreur lors de l'enregistrement.")
  } finally {
    saving.value = false
  }
}

async function toggleField(item, field) {
  try {
    const { error } = await supabase
      .from('certifications')
      .update({ [field]: !item[field] })
      .eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess('Certification mise à jour.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la mise à jour.')
  }
}

async function updateOrder(item, val) {
  try {
    const { error } = await supabase
      .from('certifications')
      .update({ display_order: Math.max(0, Number(val) || 0) })
      .eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess("Ordre d'affichage mis à jour.")
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la mise à jour.')
  }
}

function askDelete(item) {
  deletingItem.value = item
  confirmOpen.value = true
}

async function confirmDelete() {
  if (!deletingItem.value) return
  deleting.value = true
  try {
    const { error } = await supabase.from('certifications').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Certification supprimée.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la suppression.')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="font-headline-sm text-headline-sm text-primary">Certifications &amp; Formations spécialisées</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Gérez vos accréditations, domaines, dates d'obtention et liens de vérification.
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm"
        @click="openCreate"
      >
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span>Nouvelle certification</span>
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="certifications.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Ordre</th>
              <th class="px-4 py-3">Code &amp; Nom</th>
              <th class="px-4 py-3">Domaine</th>
              <th class="px-4 py-3">Visibilité</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr v-for="cert in certifications" :key="cert.id" class="hover:bg-surface-container-low/40">
              <td class="px-4 py-3 w-24">
                <input
                  :value="cert.display_order"
                  type="number"
                  min="0"
                  class="w-16 px-2 py-1 rounded bg-surface-container-low border border-outline-variant/40 text-primary font-code-metric text-center"
                  @change="updateOrder(cert, $event.target.value)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="font-code-metric text-[11px] text-secondary font-semibold">{{ cert.code }}</div>
                <div class="font-semibold text-primary">{{ cert.title }}</div>
                <div v-if="cert.issuer" class="text-[12px] text-outline">{{ cert.issuer }}</div>
              </td>
              <td class="px-4 py-3 text-on-surface-variant">
                {{ cert.meta_value || '—' }}
              </td>
              <td class="px-4 py-3 space-x-1.5">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="cert.is_published ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-outline'"
                  @click="toggleField(cert, 'is_published')"
                >
                  {{ cert.is_published ? 'Publiée' : 'Brouillon' }}
                </button>
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="cert.is_highlighted ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container-low text-outline'"
                  @click="toggleField(cert, 'is_highlighted')"
                >
                  {{ cert.is_highlighted ? 'En avant' : 'Standard' }}
                </button>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-label-sm font-semibold"
                  @click="openEdit(cert)"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(cert)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucune certification enregistrée dans Supabase.
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="!saving && (modalOpen = false)"
      >
        <div class="bg-surface-container-lowest rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 shadow-2xl border border-outline-variant/40 space-y-5">
          <div class="flex items-center justify-between border-b border-surface-container pb-3">
            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ editingId ? 'Modifier la certification' : 'Nouvelle certification' }}
            </h3>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="modalOpen = false">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="saveCertification">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Code unique *</label>
                <input v-model="form.code" required type="text" placeholder="QC-PHARMA" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Icône Material</label>
                <input v-model="form.icon" type="text" placeholder="medication" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1 sm:col-span-2">
                <label class="block font-label-md text-label-md text-primary font-semibold">Nom de la certification *</label>
                <input v-model="form.title" required type="text" placeholder="Ex. : Certification Power BI" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Organisme</label>
                <input v-model="form.issuer" type="text" placeholder="Ex. : Microsoft" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Date d'obtention</label>
                <input v-model="form.issued_at" type="date" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">Sélectionnez la date d'obtention (format AAAA-MM-JJ).</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Libellé méta</label>
                <input v-model="form.meta_label" type="text" placeholder="Domaine" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Domaine / Valeur méta</label>
                <input v-model="form.meta_value" type="text" placeholder="Pharmacie & QHSE" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Lien de vérification</label>
                <input v-model="form.credential_url" type="url" placeholder="https://exemple.com/certificat" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">URL complète commençant par https:// vers le certificat officiel.</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Ordre d'affichage</label>
                <input v-model.number="form.display_order" type="number" min="0" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
            </div>

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Description</label>
              <textarea v-model="form.description" rows="3" placeholder="Décrivez l'objectif et les compétences validées par cette certification..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
            </div>

            <div class="flex flex-wrap gap-5">
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_highlighted" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Mettre en évidence</span>
              </label>
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_published" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Publiée</span>
              </label>
            </div>

            <div class="flex justify-end gap-3 pt-3 border-t border-surface-container">
              <button type="button" class="px-4 py-2 rounded-lg bg-surface-container text-primary font-label-md" @click="modalOpen = false">
                Annuler
              </button>
              <button
                type="submit"
                :disabled="saving"
                class="px-5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md font-semibold disabled:opacity-60"
              >
                {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <ConfirmDialog
      :open="confirmOpen"
      :loading="deleting"
      title="Supprimer cette certification ?"
      :message="`La certification « ${deletingItem?.title || ''} » sera supprimée.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
