<script setup>
import { reactive, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const {
  projects,
  experiences,
  certifications,
  skills,
  syncAfterWrite,
  ensureProfileId,
  syncJunctionSkills
} = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const categoryOptions = [
  { value: 'rd_agro', label: 'R&D Agroalimentaire' },
  { value: 'digital_design', label: 'Digital & Design' },
  { value: 'ai_automation', label: 'IA & Automatisation' },
  { value: 'fintech_web3', label: 'FinTech & Web3' },
  { value: 'cybersecurity', label: 'Cybersécurité' },
  { value: 'other', label: 'Autre' }
]

const form = reactive({
  title: '',
  slug: '',
  code: '',
  category: '',
  pillar_label: '',
  subtitle: '',
  summary: '',
  description: '',
  image_url: '',
  live_url: '',
  repo_url: '',
  tagsText: '',
  metricsRows: [],
  status_badge: '',
  is_featured: false,
  experience_id: '',
  certification_id: '',
  linked_skill_ids: [],
  display_order: 0,
  is_published: true
})

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function openCreate() {
  editingId.value = null
  form.title = ''
  form.slug = ''
  form.code = ''
  form.category = ''
  form.pillar_label = ''
  form.subtitle = ''
  form.summary = ''
  form.description = ''
  form.image_url = ''
  form.live_url = ''
  form.repo_url = ''
  form.tagsText = ''
  form.metricsRows = []
  form.status_badge = ''
  form.is_featured = false
  form.experience_id = ''
  form.certification_id = ''
  form.linked_skill_ids = []
  form.display_order = projects.value.length + 1
  form.is_published = true
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.title = item.title || ''
  form.slug = item.slug || ''
  form.code = item.code || ''
  form.category = item.category || 'rd_agro'
  form.pillar_label = item.pillar_label || ''
  form.subtitle = item.subtitle || ''
  form.summary = item.summary || ''
  form.description = item.description || ''
  form.image_url = item.image_url || ''
  form.live_url = item.live_url || ''
  form.repo_url = item.repo_url || ''
  form.tagsText = Array.isArray(item.tags) ? item.tags.join(', ') : ''
  form.metricsRows =
    item.metrics && typeof item.metrics === 'object'
      ? Object.entries(item.metrics).map(([key, value]) => ({ key, value: String(value) }))
      : []
  form.status_badge = item.status_badge || ''
  form.is_featured = Boolean(item.is_featured)
  form.experience_id = item.experience_id || ''
  form.certification_id = item.certification_id || ''
  form.linked_skill_ids = Array.isArray(item.linked_skill_ids) ? [...item.linked_skill_ids] : []
  form.display_order = item.display_order ?? 0
  form.is_published = Boolean(item.is_published)
  modalOpen.value = true
}

async function saveProject() {
  if (!form.title.trim()) {
    notifyError('Le nom du projet est obligatoire.')
    return
  }

  if (!form.category) {
    notifyError('Veuillez sélectionner une catégorie.')
    return
  }

  saving.value = true
  try {
    const profileId = await ensureProfileId()
    const computedSlug = form.slug.trim() || slugify(`${form.title}-${Date.now()}`)

    const metricsObj = {}
    for (const row of form.metricsRows) {
      if (row.key?.trim()) {
        metricsObj[row.key.trim()] = row.value?.trim() || ''
      }
    }

    const payload = {
      profile_id: profileId,
      experience_id: form.experience_id || null,
      certification_id: form.certification_id || null,
      slug: computedSlug,
      code: form.code.trim(),
      category: form.category,
      pillar_label: form.pillar_label.trim(),
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      image_url: form.image_url.trim(),
      live_url: form.live_url.trim(),
      repo_url: form.repo_url.trim(),
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      metrics: metricsObj,
      status_badge: form.status_badge.trim(),
      is_featured: Boolean(form.is_featured),
      display_order: Math.max(0, Number(form.display_order) || 0),
      is_published: Boolean(form.is_published)
    }

    let savedId = editingId.value
    if (savedId) {
      const { error } = await supabase.from('projects').update(payload).eq('id', savedId)
      if (error) throw error
    } else {
      const { data, error } = await supabase.from('projects').insert([payload]).select('id').single()
      if (error) throw error
      savedId = data.id
    }

    await syncJunctionSkills('project_skills', 'project_id', savedId, form.linked_skill_ids)
    await syncAfterWrite()
    modalOpen.value = false
    notifySuccess(editingId.value ? 'Projet mis à jour.' : 'Projet ajouté.')
  } catch (err) {
    notifyError(err?.message || "Erreur lors de l'enregistrement.")
  } finally {
    saving.value = false
  }
}

async function toggleField(item, field) {
  try {
    const { error } = await supabase
      .from('projects')
      .update({ [field]: !item[field] })
      .eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess('Projet mis à jour.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors de la mise à jour.')
  }
}

async function updateOrder(item, val) {
  try {
    const { error } = await supabase
      .from('projects')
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
    const { error } = await supabase.from('projects').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Projet supprimé.')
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
        <h2 class="font-headline-sm text-headline-sm text-primary">Projets &amp; Réalisations</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Ajoutez et gérez vos réalisations R&amp;D, digitales, IA, Web3 ou cybersécurité.
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm"
        @click="openCreate"
      >
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span>Nouveau projet</span>
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="projects.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Ordre</th>
              <th class="px-4 py-3">Projet</th>
              <th class="px-4 py-3">Catégorie</th>
              <th class="px-4 py-3">Visibilité</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr v-for="proj in projects" :key="proj.id" class="hover:bg-surface-container-low/40">
              <td class="px-4 py-3 w-24">
                <input
                  :value="proj.display_order"
                  type="number"
                  min="0"
                  class="w-16 px-2 py-1 rounded bg-surface-container-low border border-outline-variant/40 text-primary font-code-metric text-center"
                  @change="updateOrder(proj, $event.target.value)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="font-semibold text-primary">{{ proj.title }}</div>
                <div v-if="proj.subtitle" class="text-[12px] text-outline">{{ proj.subtitle }}</div>
              </td>
              <td class="px-4 py-3 text-on-surface-variant">
                {{ categoryOptions.find((c) => c.value === proj.category)?.label || proj.category }}
              </td>
              <td class="px-4 py-3 space-x-1.5">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="proj.is_published ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-outline'"
                  @click="toggleField(proj, 'is_published')"
                >
                  {{ proj.is_published ? 'Publié' : 'Brouillon' }}
                </button>
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="proj.is_featured ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container-low text-outline'"
                  @click="toggleField(proj, 'is_featured')"
                >
                  {{ proj.is_featured ? 'En avant' : 'Standard' }}
                </button>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-label-sm font-semibold"
                  @click="openEdit(proj)"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(proj)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucun projet enregistré pour le moment. Cliquez sur « Nouveau projet » pour en ajouter un.
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="!saving && (modalOpen = false)"
      >
        <div class="bg-surface-container-lowest rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 shadow-2xl border border-outline-variant/40 space-y-5">
          <div class="flex items-center justify-between border-b border-surface-container pb-3">
            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ editingId ? 'Modifier le projet' : 'Nouveau projet' }}
            </h3>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="modalOpen = false">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="saveProject">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Nom du projet *</label>
                <input v-model="form.title" required type="text" placeholder="Ex. : Application de gestion de stock" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Catégorie *</label>
                <select v-model="form.category" required class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                  <option value="" disabled>Sélectionnez une catégorie</option>
                  <option v-for="c in categoryOptions" :key="c.value" :value="c.value">{{ c.label }}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Sous-titre</label>
                <input v-model="form.subtitle" type="text" placeholder="Ex. : Une solution digitale de traçabilité" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Libellé pilier</label>
                <input v-model="form.pillar_label" type="text" placeholder="Produit Phare R&D" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Lien du projet</label>
                <input v-model="form.live_url" type="url" placeholder="https://exemple.com" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">URL complète du projet en ligne (commençant par https://).</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Lien GitHub</label>
                <input v-model="form.repo_url" type="url" placeholder="https://github.com/votre-compte/projet" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">URL du dépôt de code source (commençant par https://).</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Statut</label>
                <input v-model="form.status_badge" type="text" placeholder="En production, Validé..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Ordre d'affichage</label>
                <input v-model.number="form.display_order" type="number" min="0" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Expérience liée (optionnel)</label>
                <select v-model="form.experience_id" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                  <option value="">Aucune</option>
                  <option v-for="exp in experiences" :key="exp.id" :value="exp.id">{{ exp.company }} — {{ exp.role }}</option>
                </select>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Certification liée (optionnel)</label>
                <select v-model="form.certification_id" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm">
                  <option value="">Aucune</option>
                  <option v-for="cert in certifications" :key="cert.id" :value="cert.id">{{ cert.code }} — {{ cert.title }}</option>
                </select>
              </div>
            </div>

            <MediaUploader v-model="form.image_url" label="Image du projet" folder="projects/images" />

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Résumé</label>
              <textarea v-model="form.summary" rows="2" placeholder="Présentez brièvement ce projet en quelques lignes..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
            </div>
            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Description complète</label>
              <textarea v-model="form.description" rows="3" placeholder="Décrivez le projet en détail : problématique, solution apportée et résultats..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
            </div>

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">
                Technologies / Mots-clés (séparés par des virgules)
              </label>
              <input v-model="form.tagsText" type="text" placeholder="Ex. : Vue.js, Supabase, Tailwind CSS" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              <p class="text-[11px] text-on-surface-variant">Séparez chaque technologie ou mot-clé par une virgule.</p>
            </div>

            <div class="space-y-2 p-4 rounded-xl bg-surface-container-low">
              <div class="flex items-center justify-between">
                <span class="font-label-md text-label-md text-primary font-semibold">Indicateurs (clé / valeur)</span>
                <button
                  type="button"
                  class="text-secondary font-label-sm font-semibold hover:underline"
                  @click="form.metricsRows.push({ key: '', value: '' })"
                >
                  + Ajouter indicateur
                </button>
              </div>
              <div v-for="(m, idx) in form.metricsRows" :key="idx" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input v-model="m.key" type="text" placeholder="Clé — Ex. : Utilisateurs actifs" class="sm:col-span-5 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <input v-model="m.value" type="text" placeholder="Valeur — Ex. : 1 200" class="sm:col-span-6 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <button type="button" class="sm:col-span-1 text-error" @click="form.metricsRows.splice(idx, 1)">
                  <span class="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>

            <div v-if="skills.length" class="space-y-2">
              <span class="block font-label-md text-label-md text-primary font-semibold">Compétences mobilisées</span>
              <div class="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-2 rounded-lg bg-surface-container-low">
                <label
                  v-for="sk in skills"
                  :key="sk.id"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-lowest border border-outline-variant/30 text-[12px]"
                >
                  <input v-model="form.linked_skill_ids" :value="sk.id" type="checkbox" class="rounded text-secondary" />
                  <span>{{ sk.title }}</span>
                </label>
              </div>
            </div>

            <div class="flex flex-wrap gap-5">
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_featured" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Mettre en avant</span>
              </label>
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_published" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Publié</span>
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
      title="Supprimer ce projet ?"
      :message="`Le projet « ${deletingItem?.title || ''} » sera définitivement supprimé.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
