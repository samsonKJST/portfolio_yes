<script setup>
import { reactive, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { educations, syncAfterWrite, ensureProfileId } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const form = reactive({
  degree_title: '',
  subtitle: '',
  institution: '',
  location: '',
  period_label: '',
  start_year: '',
  end_year: '',
  badge: '',
  icon: 'school',
  details: '',
  is_highlighted: false,
  display_order: 0,
  is_published: true
})

function openCreate() {
  editingId.value = null
  form.degree_title = ''
  form.subtitle = ''
  form.institution = ''
  form.location = ''
  form.period_label = ''
  form.start_year = ''
  form.end_year = ''
  form.badge = ''
  form.icon = 'school'
  form.details = ''
  form.is_highlighted = false
  form.display_order = educations.value.length + 1
  form.is_published = true
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.degree_title = item.degree_title || ''
  form.subtitle = item.subtitle || ''
  form.institution = item.institution || ''
  form.location = item.location || ''
  form.period_label = item.period_label || ''
  form.start_year = item.start_year ?? ''
  form.end_year = item.end_year ?? ''
  form.badge = item.badge || ''
  form.icon = item.icon || 'school'
  form.details = item.details || ''
  form.is_highlighted = Boolean(item.is_highlighted)
  form.display_order = item.display_order ?? 0
  form.is_published = Boolean(item.is_published)
  modalOpen.value = true
}

async function saveEducation() {
  if (!form.degree_title.trim() || !form.institution.trim() || !form.period_label.trim()) {
    notifyError('Diplôme, établissement et période sont obligatoires.')
    return
  }

  saving.value = true
  try {
    const profileId = await ensureProfileId()
    const payload = {
      profile_id: profileId,
      degree_title: form.degree_title.trim(),
      subtitle: form.subtitle.trim(),
      institution: form.institution.trim(),
      location: form.location.trim(),
      period_label: form.period_label.trim(),
      start_year: form.start_year ? Number(form.start_year) : null,
      end_year: form.end_year ? Number(form.end_year) : null,
      badge: form.badge.trim(),
      icon: form.icon.trim() || 'school',
      details: form.details.trim(),
      is_highlighted: Boolean(form.is_highlighted),
      display_order: Math.max(0, Number(form.display_order) || 0),
      is_published: Boolean(form.is_published)
    }

    if (editingId.value) {
      const { error } = await supabase.from('educations').update(payload).eq('id', editingId.value)
      if (error) throw error
    } else {
      const { error } = await supabase.from('educations').insert([payload])
      if (error) throw error
    }

    await syncAfterWrite()
    modalOpen.value = false
    notifySuccess(editingId.value ? 'Formation mise à jour.' : 'Formation ajoutée.')
  } catch (err) {
    notifyError(err?.message || "Erreur lors de l'enregistrement.")
  } finally {
    saving.value = false
  }
}

async function toggleHighlight(item) {
  try {
    const { error } = await supabase
      .from('educations')
      .update({ is_highlighted: !item.is_highlighted })
      .eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess('Mise en évidence mise à jour.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la mise à jour.')
  }
}

async function updateOrder(item, val) {
  try {
    const { error } = await supabase
      .from('educations')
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
    const { error } = await supabase.from('educations').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Formation supprimée.')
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
        <h2 class="font-headline-sm text-headline-sm text-primary">Formations &amp; Diplômes</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Gérez votre parcours académique (ordre, mise en évidence, détails).
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm"
        @click="openCreate"
      >
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span>Nouvelle formation</span>
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="educations.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Ordre</th>
              <th class="px-4 py-3">Diplôme &amp; Établissement</th>
              <th class="px-4 py-3">Période / Niveau</th>
              <th class="px-4 py-3">Mise en avant</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr v-for="edu in educations" :key="edu.id" class="hover:bg-surface-container-low/40">
              <td class="px-4 py-3 w-24">
                <input
                  :value="edu.display_order"
                  type="number"
                  min="0"
                  class="w-16 px-2 py-1 rounded bg-surface-container-low border border-outline-variant/40 text-primary font-code-metric text-center"
                  @change="updateOrder(edu, $event.target.value)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="font-semibold text-primary">{{ edu.degree_title }}</div>
                <div class="text-on-surface-variant">{{ edu.institution }}</div>
              </td>
              <td class="px-4 py-3">
                <div>{{ edu.period_label }}</div>
                <div v-if="edu.badge" class="font-code-metric text-[11px] text-outline">{{ edu.badge }}</div>
              </td>
              <td class="px-4 py-3">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="edu.is_highlighted ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container text-outline'"
                  @click="toggleHighlight(edu)"
                >
                  {{ edu.is_highlighted ? 'En vedette' : 'Standard' }}
                </button>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-label-sm font-semibold"
                  @click="openEdit(edu)"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(edu)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucune formation enregistrée dans Supabase.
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
              {{ editingId ? 'Modifier la formation' : 'Nouvelle formation' }}
            </h3>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="modalOpen = false">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="saveEducation">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1 sm:col-span-2">
                <label class="block font-label-md text-label-md text-primary font-semibold">Diplôme *</label>
                <input v-model="form.degree_title" required type="text" placeholder="Ex. : Licence en Contrôle Qualité" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Option / Sous-titre</label>
                <input v-model="form.subtitle" type="text" placeholder="Ex. : Spécialité Microbiologie" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Niveau (Badge)</label>
                <input v-model="form.badge" type="text" placeholder="BAC+2 DIPLÔME D'ÉTAT" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Établissement *</label>
                <input v-model="form.institution" required type="text" placeholder="Ex. : Université Félix Houphouët-Boigny" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Localisation</label>
                <input v-model="form.location" type="text" placeholder="Ex. : Abidjan, Côte d'Ivoire" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Période *</label>
                <input v-model="form.period_label" required type="text" placeholder="2023 - 2024" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Année début</label>
                <input v-model.number="form.start_year" type="number" min="1990" max="2100" placeholder="Ex. : 2021" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Année fin</label>
                  <input v-model.number="form.end_year" type="number" min="1990" max="2100" placeholder="Ex. : 2024" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Icône Material</label>
                <input v-model="form.icon" type="text" placeholder="Ex. : school" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">Nom de l'icône Material Symbols (ex. : school, science).</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Ordre d'affichage</label>
                <input v-model.number="form.display_order" type="number" min="0" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
            </div>

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Description</label>
              <textarea v-model="form.details" rows="3" placeholder="Décrivez la formation, les matières clés et les acquis..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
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
      title="Supprimer cette formation ?"
      :message="`La formation « ${deletingItem?.degree_title || ''} » sera supprimée.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
