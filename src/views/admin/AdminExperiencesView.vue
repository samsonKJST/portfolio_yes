<script setup>
import { computed, reactive, ref } from 'vue'
import ConfirmDialog from '../../components/admin/ConfirmDialog.vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { experiences, skills, syncAfterWrite, ensureProfileId, syncJunctionSkills } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)

const confirmOpen = ref(false)
const deletingItem = ref(null)
const deleting = ref(false)

const form = reactive({
  slug: '',
  ref_code: '',
  company: '',
  company_short: '',
  role: '',
  contract_type: '',
  location: '',
  period_label: '',
  duration_label: '',
  start_date: '',
  end_date: '',
  is_current: false,
  is_featured: false,
  status_badge: '',
  summary: '',
  missions_title: 'Missions Spécifiques & Analyses Opérationnelles',
  missions: [],
  kpis: [],
  media_items: [],
  appliedSkillsText: '',
  linked_skill_ids: [],
  logo_url: '',
  icon: 'factory',
  display_order: 0,
  is_published: true
})

const selectableSkills = computed(() => skills.value.filter((s) => s.skill_type === 'bar' || s.skill_type === 'domain'))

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
  form.slug = ''
  form.ref_code = ''
  form.company = ''
  form.company_short = ''
  form.role = ''
  form.contract_type = ''
  form.location = ''
  form.period_label = ''
  form.duration_label = ''
  form.start_date = ''
  form.end_date = ''
  form.is_current = false
  form.is_featured = false
  form.status_badge = ''
  form.summary = ''
  form.missions_title = 'Missions Spécifiques & Analyses Opérationnelles'
  form.missions = []
  form.kpis = []
  form.media_items = []
  form.appliedSkillsText = ''
  form.linked_skill_ids = []
  form.logo_url = ''
  form.icon = 'factory'
  form.display_order = experiences.value.length + 1
  form.is_published = true
  modalOpen.value = true
}

function openEdit(item) {
  editingId.value = item.id
  form.slug = item.slug || ''
  form.ref_code = item.ref_code || ''
  form.company = item.company || ''
  form.company_short = item.company_short || ''
  form.role = item.role || ''
  form.contract_type = item.contract_type || ''
  form.location = item.location || ''
  form.period_label = item.period_label || ''
  form.duration_label = item.duration_label || ''
  form.start_date = item.start_date || ''
  form.end_date = item.end_date || ''
  form.is_current = Boolean(item.is_current)
  form.is_featured = Boolean(item.is_featured)
  form.status_badge = item.status_badge || ''
  form.summary = item.summary || ''
  form.missions_title = item.missions_title || 'Missions Spécifiques & Analyses Opérationnelles'
  form.missions = Array.isArray(item.missions)
    ? item.missions.map((m) =>
        typeof m === 'string' ? { title: '', description: m } : { title: m.title || '', description: m.description || '' }
      )
    : []
  form.kpis = Array.isArray(item.kpis) ? item.kpis.map((k) => ({ ...k })) : []
  form.media_items = Array.isArray(item.media_items) ? item.media_items.map((m) => ({ ...m })) : []
  form.appliedSkillsText = Array.isArray(item.applied_skills) ? item.applied_skills.join(', ') : ''
  form.linked_skill_ids = Array.isArray(item.linked_skill_ids) ? [...item.linked_skill_ids] : []
  form.logo_url = item.logo_url || ''
  form.icon = item.icon || 'factory'
  form.display_order = item.display_order ?? 0
  form.is_published = Boolean(item.is_published)
  modalOpen.value = true
}

async function saveExperience() {
  if (!form.company.trim() || !form.role.trim() || !form.period_label.trim()) {
    notifyError('Entreprise, poste occupé et période sont obligatoires.')
    return
  }

  saving.value = true
  try {
    const profileId = await ensureProfileId()
    const computedSlug = form.slug.trim() || slugify(`exp-${form.company}-${Date.now()}`)

    const payload = {
      profile_id: profileId,
      slug: computedSlug,
      ref_code: form.ref_code.trim(),
      company: form.company.trim(),
      company_short: form.company_short.trim() || form.company.trim(),
      role: form.role.trim(),
      contract_type: form.contract_type.trim(),
      location: form.location.trim(),
      period_label: form.period_label.trim(),
      duration_label: form.duration_label.trim(),
      start_date: form.start_date || null,
      end_date: form.is_current ? null : form.end_date || null,
      is_current: Boolean(form.is_current),
      is_featured: Boolean(form.is_featured),
      status_badge: form.status_badge.trim(),
      summary: form.summary.trim(),
      missions_title: form.missions_title.trim() || 'Missions et Résultats Clés',
      missions: form.missions
        .filter((m) => m.description?.trim() || m.title?.trim())
        .map((m) => ({ title: m.title.trim(), description: m.description.trim() })),
      kpis: form.kpis
        .filter((k) => k.label?.trim() || k.value?.trim())
        .map((k) => ({ label: k.label.trim(), value: k.value.trim(), highlight: Boolean(k.highlight) })),
      media_items: form.media_items
        .filter((m) => m.url?.trim())
        .map((m) => ({
          url: m.url.trim(),
          alt: m.alt?.trim() || m.title?.trim() || form.company.trim(),
          title: m.title?.trim() || '',
          subtitle: m.subtitle?.trim() || ''
        })),
      applied_skills: form.appliedSkillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      logo_url: form.logo_url.trim(),
      icon: form.icon.trim() || 'factory',
      display_order: Math.max(0, Number(form.display_order) || 0),
      is_published: Boolean(form.is_published)
    }

    let savedId = editingId.value
    if (savedId) {
      const { error } = await supabase.from('experiences').update(payload).eq('id', savedId)
      if (error) throw error
    } else {
      const { data, error } = await supabase.from('experiences').insert([payload]).select('id').single()
      if (error) throw error
      savedId = data.id
    }

    await syncJunctionSkills('experience_skills', 'experience_id', savedId, form.linked_skill_ids)
    await syncAfterWrite()
    modalOpen.value = false
    notifySuccess(editingId.value ? 'Expérience mise à jour.' : 'Expérience ajoutée.')
  } catch (err) {
    notifyError(err?.message || "Erreur lors de l'enregistrement.")
  } finally {
    saving.value = false
  }
}

async function togglePublish(item) {
  try {
    const { error } = await supabase
      .from('experiences')
      .update({ is_published: !item.is_published })
      .eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess(item.is_published ? 'Expérience dépubliée.' : 'Expérience publiée.')
  } catch (err) {
    notifyError(err?.message || 'Erreur lors du changement de statut.')
  }
}

async function updateOrder(item, nextOrder) {
  const orderVal = Math.max(0, Number(nextOrder) || 0)
  try {
    const { error } = await supabase.from('experiences').update({ display_order: orderVal }).eq('id', item.id)
    if (error) throw error
    await syncAfterWrite()
    notifySuccess("Ordre d'affichage mis à jour.")
  } catch (err) {
    notifyError(err?.message || "Impossible de modifier l'ordre.")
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
    const { error } = await supabase.from('experiences').delete().eq('id', deletingItem.value.id)
    if (error) throw error
    await syncAfterWrite()
    confirmOpen.value = false
    deletingItem.value = null
    notifySuccess('Expérience supprimée.')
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
        <h2 class="font-headline-sm text-headline-sm text-primary">Expériences professionnelles</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Gérez vos postes, stages, missions, résultats KPI et visuels associés.
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-sm"
        @click="openCreate"
      >
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span>Nouvelle expérience</span>
      </button>
    </div>

    <div class="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
      <div v-if="experiences.length" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
            <tr>
              <th class="px-4 py-3">Ordre</th>
              <th class="px-4 py-3">Entreprise &amp; Poste</th>
              <th class="px-4 py-3">Période</th>
              <th class="px-4 py-3">Statut</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-container text-body-sm font-body-sm">
            <tr v-for="exp in experiences" :key="exp.id" class="hover:bg-surface-container-low/40">
              <td class="px-4 py-3 w-24">
                <input
                  :value="exp.display_order"
                  type="number"
                  min="0"
                  class="w-16 px-2 py-1 rounded bg-surface-container-low border border-outline-variant/40 text-primary font-code-metric text-center"
                  @change="updateOrder(exp, $event.target.value)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="font-semibold text-primary">{{ exp.company }}</div>
                <div class="text-on-surface-variant">{{ exp.role }}</div>
                <div v-if="exp.is_featured" class="inline-block mt-1 px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-code-metric text-[11px]">
                  Mise en avant (Accueil)
                </div>
              </td>
              <td class="px-4 py-3 text-on-surface-variant">
                <div>{{ exp.period_label }}</div>
                <div v-if="exp.contract_type" class="text-[12px] text-outline">{{ exp.contract_type }}</div>
              </td>
              <td class="px-4 py-3">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-full font-code-metric text-[11px] font-semibold"
                  :class="exp.is_published ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-outline'"
                  @click="togglePublish(exp)"
                >
                  {{ exp.is_published ? 'Publiée' : 'Brouillon' }}
                </button>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container text-primary font-label-sm font-semibold"
                  @click="openEdit(exp)"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container font-label-sm font-semibold"
                  @click="askDelete(exp)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-on-surface-variant font-body-sm">
        Aucune expérience enregistrée dans Supabase.
      </div>
    </div>

    <!-- Modal CRUD Expérience -->
    <Teleport to="body">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="!saving && (modalOpen = false)"
      >
        <div class="bg-surface-container-lowest rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 shadow-2xl border border-outline-variant/40 space-y-5">
          <div class="flex items-center justify-between border-b border-surface-container pb-3">
            <h3 class="font-headline-sm text-headline-sm text-primary">
              {{ editingId ? 'Modifier l’expérience' : 'Nouvelle expérience professionnelle' }}
            </h3>
            <button type="button" class="p-1 rounded-lg hover:bg-surface-container" @click="modalOpen = false">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form class="space-y-4" @submit.prevent="saveExperience">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Entreprise *</label>
                <input v-model="form.company" required type="text" placeholder="Ex. : Solibra CI" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Nom court / Filiale</label>
                <input v-model="form.company_short" type="text" placeholder="Solibra CI · Bouaflé" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Poste occupé *</label>
                <input v-model="form.role" required type="text" placeholder="Ex. : Technicien Contrôle Qualité" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Type de contrat</label>
                <input v-model="form.contract_type" type="text" placeholder="CDD, Stage, Alternance..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Localisation</label>
                <input v-model="form.location" type="text" placeholder="Ex. : Bouaflé, Côte d'Ivoire" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">Ville et pays du lieu d'exercice.</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Période affichée *</label>
                <input v-model="form.period_label" required type="text" placeholder="Juil. 2026 – Aujourd'hui" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Date de début</label>
                <input v-model="form.start_date" type="date" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                <p class="text-[11px] text-on-surface-variant">Sélectionnez la date de début (format AAAA-MM-JJ).</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Date de fin</label>
                <input v-model="form.end_date" :disabled="form.is_current" type="date" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm disabled:opacity-50" />
                <p class="text-[11px] text-on-surface-variant">Sélectionnez la date de fin, ou cochez « Poste actuel » pour la laisser vide.</p>
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Durée</label>
                <input v-model="form.duration_label" type="text" placeholder="5 mois" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Code référence / Badge</label>
                <input v-model="form.ref_code" type="text" placeholder="REF: SOL-BFL-LAB" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Badge statut</label>
                <input v-model="form.status_badge" type="text" placeholder="Poste Actif" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
              <div class="space-y-1">
                <label class="block font-label-md text-label-md text-primary font-semibold">Ordre d'affichage</label>
                <input v-model.number="form.display_order" type="number" min="0" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              </div>
            </div>

            <div class="flex flex-wrap gap-5 pt-1">
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_current" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Poste actuel</span>
              </label>
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_featured" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Afficher sur l'accueil</span>
              </label>
              <label class="inline-flex items-center gap-2">
                <input v-model="form.is_published" type="checkbox" class="rounded text-secondary" />
                <span class="font-label-md text-label-md text-primary">Publiée</span>
              </label>
            </div>

            <MediaUploader v-model="form.logo_url" label="Logo de l'entreprise" folder="experiences/logos" />

            <div class="space-y-1">
              <label class="block font-label-md text-label-md text-primary font-semibold">Description / Résumé</label>
              <textarea v-model="form.summary" rows="3" placeholder="Présentez brièvement ce poste, vos responsabilités et les résultats obtenus..." class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm"></textarea>
            </div>

            <!-- Missions -->
            <div class="space-y-2 p-4 rounded-xl bg-surface-container-low">
              <div class="flex items-center justify-between">
                <span class="font-label-md text-label-md text-primary font-semibold">Missions détaillées</span>
                <button
                  type="button"
                  class="text-secondary font-label-sm font-semibold hover:underline"
                  @click="form.missions.push({ title: '', description: '' })"
                >
                  + Ajouter une mission
                </button>
              </div>
              <div v-for="(m, idx) in form.missions" :key="idx" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                <input v-model="m.title" type="text" placeholder="Titre (optionnel) — Ex. : Analyses HACCP" class="sm:col-span-4 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <input v-model="m.description" type="text" placeholder="Détail de la mission — Ex. : Suivi des points critiques" class="sm:col-span-7 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <button type="button" class="sm:col-span-1 text-error p-1" @click="form.missions.splice(idx, 1)">
                  <span class="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>

            <!-- KPIs -->
            <div class="space-y-2 p-4 rounded-xl bg-surface-container-low">
              <div class="flex items-center justify-between">
                <span class="font-label-md text-label-md text-primary font-semibold">Résultats &amp; Indicateurs (KPIs)</span>
                <button
                  type="button"
                  class="text-secondary font-label-sm font-semibold hover:underline"
                  @click="form.kpis.push({ label: '', value: '', highlight: false })"
                >
                  + Ajouter un KPI
                </button>
              </div>
              <div v-for="(k, idx) in form.kpis" :key="idx" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input v-model="k.label" type="text" placeholder="Indicateur — Ex. : Taux de conformité" class="sm:col-span-5 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <input v-model="k.value" type="text" placeholder="Valeur — Ex. : 98%" class="sm:col-span-4 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
                <label class="sm:col-span-2 inline-flex items-center gap-1 text-[12px]">
                  <input v-model="k.highlight" type="checkbox" /> Accent
                </label>
                <button type="button" class="sm:col-span-1 text-error p-1" @click="form.kpis.splice(idx, 1)">
                  <span class="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>

            <!-- Galerie médias -->
            <div class="space-y-3 p-4 rounded-xl bg-surface-container-low">
              <div class="flex items-center justify-between">
                <span class="font-label-md text-label-md text-primary font-semibold">Photos associées (Galerie)</span>
                <button
                  type="button"
                  class="text-secondary font-label-sm font-semibold hover:underline"
                  @click="form.media_items.push({ url: '', title: '', subtitle: '', alt: '' })"
                >
                  + Ajouter une photo
                </button>
              </div>
              <div v-for="(media, idx) in form.media_items" :key="idx" class="p-3 rounded-lg bg-surface-container-lowest space-y-2 border border-outline-variant/30">
                <div class="flex justify-between items-center">
                  <span class="font-code-metric text-[11px] text-outline">Photo #{{ idx + 1 }}</span>
                  <button type="button" class="text-error text-[12px]" @click="form.media_items.splice(idx, 1)">Retirer</button>
                </div>
                <MediaUploader v-model="media.url" label="Image" folder="experiences/gallery" />
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input v-model="media.title" type="text" placeholder="Titre superposé — Ex. : Laboratoire" class="px-2.5 py-1.5 rounded bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                  <input v-model="media.subtitle" type="text" placeholder="Légende — Ex. : Zone de prélèvement" class="px-2.5 py-1.5 rounded bg-surface-container-low border border-outline-variant/40 text-body-sm" />
                </div>
              </div>
            </div>

            <!-- Compétences associées -->
            <div class="space-y-2">
              <label class="block font-label-md text-label-md text-primary font-semibold">
                Tags de compétences (séparés par des virgules)
              </label>
              <input v-model="form.appliedSkillsText" type="text" placeholder="Ex. : HACCP, Microbiologie, Spectroscopie" class="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-body-sm" />
              <p class="text-[11px] text-on-surface-variant">Séparez chaque compétence par une virgule.</p>
            </div>

            <div v-if="selectableSkills.length" class="space-y-2">
              <span class="block font-label-md text-label-md text-primary font-semibold">
                Compétences liées (table relationnelle)
              </span>
              <div class="flex flex-wrap gap-2">
                <label
                  v-for="sk in selectableSkills"
                  :key="sk.id"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low border border-outline-variant/30 text-[12px]"
                >
                  <input v-model="form.linked_skill_ids" :value="sk.id" type="checkbox" class="rounded text-secondary" />
                  <span>{{ sk.title }}</span>
                </label>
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
      title="Supprimer cette expérience ?"
      :message="`L'expérience « ${deletingItem?.company || ''} » sera définitivement supprimée.`"
      @confirm="confirmDelete"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
