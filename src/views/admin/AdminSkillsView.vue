<script setup>
import { computed, reactive, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { skills, syncAfterWrite, ensureProfileId } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const activeType = ref('bar')
const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const typeTabs = [
  { key: 'bar', label: 'Compétences (Barres)' },
  { key: 'protocol', label: 'Protocoles Labo' },
  { key: 'instrument', label: 'Instruments' },
  { key: 'domain', label: 'Domaines' }
]

const filteredSkills = computed(() => skills.value.filter((s) => s.skill_type === activeType.value))

const form = reactive({
  skill_type: 'bar',
  category: 'general',
  code: '',
  badge: '',
  title: '',
  description: '',
  level_label: '',
  percent: 90,
  bar_color: 'bg-primary',
  column_index: 1,
  footer_tag: '',
  status_label: '',
  image_url: '',
  icon: 'science',
  display_order: 0,
  is_published: true,
  // Protocol metadata
  modalTitle: '',
  objective: '',
  safety: '',
  rows: [],
  steps: []
})

function openCreate() {
  editingId.value = null
  form.skill_type = activeType.value
  form.category = ''
  form.code = ''
  form.badge = ''
  form.title = ''
  form.description = ''
  form.level_label = ''
  form.percent = 90
  form.bar_color = 'bg-primary'
  form.column_index = 1
  form.footer_tag = ''
  form.status_label = ''
  form.image_url = ''
  form.icon = 'science'
  form.display_order = filteredSkills.value.length + 1
  form.is_published = true
  form.modalTitle = ''
  form.objective = ''
  form.safety = ''
  form.rows =
    activeType.value === 'protocol'
      ? [
          { icon: 'science', label: 'Instruments / Réactifs :', value: '' },
          { icon: 'rule', label: 'Critère :', value: '' },
          { icon: 'verified_user', label: 'Impact :', value: '' }
        ]
      : []
  form.steps = activeType.value === 'protocol' ? [''] : []
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.skill_type = item.skill_type || 'bar'
  form.category = item.category || 'general'
  form.code = item.code || ''
  form.badge = item.badge || ''
  form.title = item.title || ''
  form.description = item.description || ''
  form.level_label = item.level_label || ''
  form.percent = item.percent ?? 90
  form.bar_color = item.bar_color || 'bg-primary'
  form.column_index = item.column_index || 1
  form.footer_tag = item.footer_tag || ''
  form.status_label = item.status_label || ''
  form.image_url = item.image_url || ''
  form.icon = item.icon || 'science'
  form.display_order = item.display_order ?? 0
  form.is_published = Boolean(item.is_published)

  const meta = item.metadata && typeof item.metadata === 'object' ? item.metadata : {}
  form.modalTitle = meta.modalTitle || ''
  form.objective = meta.objective || ''
  form.safety = meta.safety || ''
  form.rows = Array.isArray(meta.rows) ? meta.rows.map((r) => ({ ...r })) : []
  form.steps = Array.isArray(meta.steps) ? [...meta.steps] : []
  modalOpen.value = true
}

async function saveSkill() {
  if (!form.title.trim()) {
    notifyError('Le nom est obligatoire.')
    return
  }

  if (form.skill_type === 'protocol' && !form.category) {
    notifyError('Veuillez sélectionner une catégorie de protocole.')
    return
  }

  saving.value = true
  try {
    const profileId = await ensureProfileId()
    const cleanCode = form.code.trim() || null

    const metadata =
      form.skill_type === 'protocol'
        ? {
            modalTitle: form.modalTitle.trim() || form.title.trim(),
            objective: form.objective.trim(),
            safety: form.safety.trim(),
            rows: form.rows
              .filter((r) => r.label?.trim() || r.value?.trim())
              .map((r) => ({
                icon: r.icon?.trim() || 'science',
                label: r.label?.trim() || '',
                value: r.value?.trim() || ''
              })),
            steps: form.steps.map((s) => s.trim()).filter(Boolean)
          }
        : {}

    const payload = {
      profile_id: profileId,
      skill_type: form.skill_type,
      category: form.category.trim() || 'general',
      code: cleanCode,
      badge: form.badge.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      level_label: form.skill_type === 'bar' ? form.level_label.trim() : '',
      percent: form.skill_type === 'bar' ? Math.min(100, Math.max(0, Number(form.percent) || 0)) : null,
      bar_color: form.bar_color,
      column_index: Number(form.column_index) === 2 ? 2 : 1,
      footer_tag: form.footer_tag.trim(),
      status_label: form.status_label.trim(),
      image_url: form.image_url.trim(),
      icon: form.icon.trim() || 'science',
      metadata,
      display_order: Math.max(0, Number(form.display_order) || 0),
      is_published: Boolean(form.is_published)
    }

    if (editingId.value) {
      const { error } = await supabase.from('skills').update(payload).eq('id', editingId.value)
      if (error) throw error
    } else {
      const { error } = await supabase.from('skills').insert([payload])
      if (error) throw error
    }

    await syncAfterWrite()
    modalOpen.value = false
    notifySuccess(editingId.value ? 'Élément mis à jour.' : 'Élément ajouté.')
  } catch (err) {
    notifyError(err?.message || "Erreur lors de l'enregistrement.")
  } finally {
    saving.value = false
  }
}

async function togglePublish(item) {
  try {
    const { error } = await supabase.from('skills').update({ is_published: !item.is_published }).eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess(item.is_published ? 'Élément dépublié.' : 'Élément publié.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors du changement de statut.')
  }
}

async function updateOrder(item, val) {
  try {
    const { error } = await supabase
      .from('skills')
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
    const { error } = await supabase.from('skills').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Élément supprimé.')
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
        <h2 class="font-headline-sm text-headline-sm text-primary">Compétences, Protocoles &amp; Instruments</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Gérez les barres techniques, fiches méthodes BPL (metadata), équipements et domaines.
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm"
        @click="openCreate"
      >
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span>Ajouter ({{ typeTabs.find((t) => t.key === activeType)?.label }})</span>
      </button>
    </div>

    <!-- Type tabs -->
    <div class="flex flex-wrap gap-2 p-1.5 bg-surface-container-lowest rounded-xl border border-outline-variant/30 w-fit">
      <button
        v-for="tab in typeTabs"
        :key="tab.key"
        type="button"
        class="px-4 py-2 rounded-lg font-label-md text-label-md transition-colors"
        :class="
          activeType === tab.key
            ? 'bg-primary text-on-primary font-semibold'
            : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
        "
        @click="activeType = tab.key"
      >
        {{ tab.label }} ({{ skills.filter((s) => s.skill_type === tab.key).length }})
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="filteredSkills.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Ordre</th>
              <th class="px-4 py-3">Titre / Code</th>
              <th class="px-4 py-3">Détail</th>
              <th class="px-4 py-3">Statut</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr v-for="item in filteredSkills" :key="item.id" class="hover:bg-surface-container-low/40">
              <td class="px-4 py-3 w-24">
                <input
                  :value="item.display_order"
                  type="number"
                  min="0"
                  class="w-16 px-2 py-1 rounded bg-surface-container-low border border-outline-variant/40 text-primary font-code-metric text-center"
                  @change="updateOrder(item, $event.target.value)"
                />
              </td>
              <td class="px-4 py-3">
                <div v-if="item.code" class="font-code-metric text-[11px] text-secondary font-semibold">
                  {{ item.code }}
                </div>
                <div class="font-semibold text-primary">{{ item.title }}</div>
                <div class="text-[12px] text-outline line-clamp-1">{{ item.description }}</div>
              </td>
              <td class="px-4 py-3 text-on-surface-variant">
                <template v-if="item.skill_type === 'bar'">
                  <span class="font-code-metric font-semibold text-primary">{{ item.percent }}%</span>
                  · Col {{ item.column_index }}
                </template>
                <template v-else-if="item.skill_type === 'protocol'">
                  {{ item.category }} · {{ item.badge }}
                </template>
                <template v-else-if="item.skill_type === 'instrument'">
                  {{ item.badge }} · {{ item.status_label }}
                </template>
                <template v-else>
                  {{ item.category }}
                </template>
              </td>
              <td class="px-4 py-3">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="item.is_published ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-outline'"
                  @click="togglePublish(item)"
                >
                  {{ item.is_published ? 'Publié' : 'Brouillon' }}
                </button>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-label-sm font-semibold"
                  @click="openEdit(item)"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(item)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucun élément dans cette catégorie.
      </div>
    </div>

    <!-- Modal CRUD Skill -->
    <Teleport to="body">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="!saving && (modalOpen = false)"
      >
        <div class="bg-surface-container-lowest rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 shadow-2xl border border-outline-variant/40 space-y-5">
          <div class="flex items-center justify-between border-b border-surface-container pb-3">
            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ editingId ? 'Modifier' : 'Ajouter' }} — {{ typeTabs.find((t) => t.key === form.skill_type)?.label }}
            </h3>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="modalOpen = false">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="saveSkill">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1 sm:col-span-2">
                <label class="block font-label-md text-label-md text-primary font-semibold">Nom / Titre *</label>
                <input v-model="form.title" required type="text" placeholder="Ex. : Python" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>

              <!-- Champs spécifiques BAR -->
              <template v-if="form.skill_type === 'bar'">
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Niveau affiché</label>
                  <input v-model="form.level_label" type="text" placeholder="Ex. : Intermédiaire" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Pourcentage (0-100)</label>
                  <input v-model.number="form.percent" type="number" min="0" max="100" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Couleur de barre</label>
                  <select v-model="form.bar_color" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                    <option value="bg-primary">Bleu Principal (bg-primary)</option>
                    <option value="bg-secondary">Vert Laboratoire (bg-secondary)</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Colonne d'affichage</label>
                  <select v-model.number="form.column_index" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                    <option :value="1">Colonne 1 (Gauche)</option>
                    <option :value="2">Colonne 2 (Droite)</option>
                  </select>
                </div>
              </template>

              <!-- Champs spécifiques PROTOCOL -->
              <template v-if="form.skill_type === 'protocol'">
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Code protocole *</label>
                  <input v-model="form.code" required type="text" placeholder="METH-PC-01" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Catégorie</label>
                  <select v-model="form.category" required class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                    <option value="" disabled>Sélectionnez une catégorie</option>
                    <option value="physico-chimie">Physico-Chimie</option>
                    <option value="microbio">Microbiologie &amp; BPL</option>
                    <option value="sanitation">Sanitation CIP &amp; Gaz</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Badge</label>
                  <input v-model="form.badge" type="text" placeholder="Potentiométrie" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Tag pied de carte</label>
                  <input v-model="form.footer_tag" type="text" placeholder="Maîtrise Avancée" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
              </template>

              <!-- Champs spécifiques INSTRUMENT -->
              <template v-if="form.skill_type === 'instrument'">
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Badge</label>
                  <input v-model="form.badge" type="text" placeholder="UV-VIS Spectro" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
                <div class="space-y-1">
                  <label class="block font-label-md text-label-md text-primary font-semibold">Statut</label>
                  <input v-model="form.status_label" type="text" placeholder="Étalonnage photométrique" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
              </template>

              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Ordre d'affichage</label>
                <input v-model.number="form.display_order" type="number" min="0" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="flex items-center pt-5">
                <label class="inline-flex items-center gap-2">
                  <input v-model="form.is_published" type="checkbox" class="rounded text-secondary" />
                  <span class="font-label-md text-label-md text-primary">Publié</span>
                </label>
              </div>
            </div>

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Description</label>
              <textarea v-model="form.description" rows="2" placeholder="Décrivez brièvement cette compétence et son contexte d'utilisation..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
            </div>

            <MediaUploader
              v-if="form.skill_type === 'instrument'"
              v-model="form.image_url"
              label="Photo de l'instrument"
              folder="skills/instruments"
            />

            <!-- Metadata structurée du Protocole -->
            <div v-if="form.skill_type === 'protocol'" class="space-y-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
              <h4 class="font-label-lg text-label-lg text-primary font-semibold">Détails structurés du protocole (metadata)</h4>

              <div class="space-y-1">
                <label class="block font-label-sm text-label-sm text-primary font-semibold">Titre complet de la modale</label>
                <input v-model="form.modalTitle" type="text" placeholder="Ex. : Méthode de titrage potentiométrique" class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-sm text-label-sm text-primary font-semibold">Objectif industriel</label>
                <textarea v-model="form.objective" rows="2" placeholder="Décrivez l'objectif industriel de ce protocole et son importance..." class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-body-sm"></textarea>
              </div>

              <!-- Lignes Instruments / Critères / Impact -->
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-label-sm text-label-sm text-primary font-semibold">Instruments, Critères &amp; Impact</span>
                  <button
                    type="button"
                    class="text-secondary font-label-sm font-semibold hover:underline"
                    @click="form.rows.push({ icon: 'science', label: '', value: '' })"
                  >
                    + Ajouter ligne
                  </button>
                </div>
                <div v-for="(r, idx) in form.rows" :key="idx" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input v-model="r.icon" type="text" placeholder="Icône" class="sm:col-span-2 px-2 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                  <input v-model="r.label" type="text" placeholder="Libellé :" class="sm:col-span-3 px-2 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                  <input v-model="r.value" type="text" placeholder="Valeur" class="sm:col-span-6 px-2 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                  <button type="button" class="sm:col-span-1 text-error" @click="form.rows.splice(idx, 1)">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>

              <!-- Étapes -->
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-label-sm text-label-sm text-primary font-semibold">Étapes détaillées</span>
                  <button
                    type="button"
                    class="text-secondary font-label-sm font-semibold hover:underline"
                    @click="form.steps.push('')"
                  >
                    + Ajouter étape
                  </button>
                </div>
                <div v-for="(st, idx) in form.steps" :key="idx" class="flex gap-2 items-center">
                  <span class="font-code-metric text-[12px] text-secondary font-bold w-6">{{ idx + 1 }}.</span>
                  <input v-model="form.steps[idx]" type="text" placeholder="Décrivez l'étape — Ex. : Préparer l'échantillon" class="flex-1 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                  <button type="button" class="text-error" @click="form.steps.splice(idx, 1)">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>

              <div class="space-y-1">
                <label class="block font-label-sm text-label-sm text-primary font-semibold">Consignes de sécurité &amp; BPL</label>
                <textarea v-model="form.safety" rows="2" placeholder="Indiquez les consignes de sécurité et les règles BPL à respecter..." class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-body-sm"></textarea>
              </div>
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
      title="Supprimer cet élément ?"
      :message="`« ${deletingItem?.title || ''} » sera supprimé.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
