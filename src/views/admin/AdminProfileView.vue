<script setup>
import { reactive, ref, watch } from 'vue'
import MediaUploader from '../../components/admin/MediaUploader.vue'
import { useAdminAuth } from '../../composables/useAdminAuth'
import { useAdminStore } from '../../composables/useAdminStore'
import { useToast } from '../../composables/useToast'
import { supabase } from '../../lib/supabase'

const { user } = useAdminAuth()
const { profile, syncAfterWrite } = useAdminStore()
const { notifySuccess, notifyError } = useToast()

const saving = ref(false)

const form = reactive({
  profile_code: '',
  full_name: '',
  short_name: '',
  initials: '',
  subtitle: '',
  title: '',
  hero_kicker: '',
  bio: '',
  footer_bio: '',
  operational_status: '',
  current_site_badge: '',
  availability_label: '',
  is_available: true,
  compliance_badge: '',
  specialty_badge: '',
  hero_badge_value: '',
  hero_badge_label: '',
  age_label: '',
  personal_status_label: '',
  location: '',
  secondary_location: '',
  phone_primary: '',
  phone_secondary: '',
  email: '',
  linkedin_url: '',
  whatsapp_url: '',
  portrait_url: '',
  hero_photo_url: '',
  cv_image_url: '',
  home_metrics: [],
  core_pillars: [],
  is_published: true
})

function syncFromStore(p) {
  if (!p) return
  form.profile_code = p.profile_code || ''
  form.full_name = p.full_name || ''
  form.short_name = p.short_name || ''
  form.initials = p.initials || ''
  form.subtitle = p.subtitle || ''
  form.title = p.title || ''
  form.hero_kicker = p.hero_kicker || ''
  form.bio = p.bio || ''
  form.footer_bio = p.footer_bio || ''
  form.operational_status = p.operational_status || ''
  form.current_site_badge = p.current_site_badge || ''
  form.availability_label = p.availability_label || ''
  form.is_available = p.is_available ?? true
  form.compliance_badge = p.compliance_badge || ''
  form.specialty_badge = p.specialty_badge || ''
  form.hero_badge_value = p.hero_badge_value || ''
  form.hero_badge_label = p.hero_badge_label || ''
  form.age_label = p.age_label || ''
  form.personal_status_label = p.personal_status_label || ''
  form.location = p.location || ''
  form.secondary_location = p.secondary_location || ''
  form.phone_primary = p.phone_primary || ''
  form.phone_secondary = p.phone_secondary || ''
  form.email = p.email || ''
  form.linkedin_url = p.linkedin_url || ''
  form.whatsapp_url = p.whatsapp_url || ''
  form.portrait_url = p.portrait_url || ''
  form.hero_photo_url = p.hero_photo_url || ''
  form.cv_image_url = p.cv_image_url || ''
  form.home_metrics = Array.isArray(p.home_metrics)
    ? p.home_metrics.map((m) => ({ ...m }))
    : []
  form.core_pillars = Array.isArray(p.core_pillars)
    ? p.core_pillars.map((c) => ({
        ...c,
        tagsText: Array.isArray(c.tags) ? c.tags.join(', ') : ''
      }))
    : []
  form.is_published = p.is_published ?? true
}

watch(profile, (val) => syncFromStore(val), { immediate: true })

function addMetric() {
  form.home_metrics.push({
    code: `IND-0${form.home_metrics.length + 1}`,
    icon: 'insights',
    value: '',
    label: '',
    description: '',
    progress: 100
  })
}

function removeMetric(index) {
  form.home_metrics.splice(index, 1)
}

function addPillar() {
  form.core_pillars.push({
    id: `PILIER 0${form.core_pillars.length + 1}`,
    icon: 'biotech',
    title: '',
    description: '',
    tagsTitle: 'Compétences Clés :',
    tagsText: ''
  })
}

function removePillar(index) {
  form.core_pillars.splice(index, 1)
}

async function saveProfile() {
  if (!form.full_name.trim() || !form.short_name.trim() || !form.initials.trim() || !form.title.trim()) {
    notifyError('Les champs Nom complet, Nom court, Initiales et Titre professionnel sont obligatoires.')
    return
  }

  saving.value = true
  try {
    const cleanPillars = form.core_pillars.map((p) => ({
      id: p.id?.trim() || '',
      icon: p.icon?.trim() || 'biotech',
      title: p.title?.trim() || '',
      description: p.description?.trim() || '',
      tagsTitle: p.tagsTitle?.trim() || '',
      tags: String(p.tagsText || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    }))

    const cleanMetrics = form.home_metrics.map((m) => ({
      code: m.code?.trim() || '',
      icon: m.icon?.trim() || 'insights',
      value: m.value?.trim() || '',
      label: m.label?.trim() || '',
      description: m.description?.trim() || '',
      progress: Math.min(100, Math.max(0, Number(m.progress) || 0))
    }))

    const payload = {
      profile_code: form.profile_code.trim(),
      full_name: form.full_name.trim(),
      short_name: form.short_name.trim(),
      initials: form.initials.trim().slice(0, 5),
      subtitle: form.subtitle.trim(),
      title: form.title.trim(),
      hero_kicker: form.hero_kicker.trim(),
      bio: form.bio.trim(),
      footer_bio: form.footer_bio.trim(),
      operational_status: form.operational_status.trim(),
      current_site_badge: form.current_site_badge.trim(),
      availability_label: form.availability_label.trim(),
      is_available: Boolean(form.is_available),
      compliance_badge: form.compliance_badge.trim(),
      specialty_badge: form.specialty_badge.trim(),
      hero_badge_value: form.hero_badge_value.trim(),
      hero_badge_label: form.hero_badge_label.trim(),
      age_label: form.age_label.trim(),
      personal_status_label: form.personal_status_label.trim(),
      location: form.location.trim(),
      secondary_location: form.secondary_location.trim(),
      phone_primary: form.phone_primary.trim(),
      phone_secondary: form.phone_secondary.trim(),
      email: form.email.trim(),
      linkedin_url: form.linkedin_url.trim(),
      whatsapp_url: form.whatsapp_url.trim(),
      portrait_url: form.portrait_url.trim(),
      hero_photo_url: form.hero_photo_url.trim(),
      cv_image_url: form.cv_image_url.trim(),
      home_metrics: cleanMetrics,
      core_pillars: cleanPillars,
      is_published: Boolean(form.is_published)
    }

    if (profile.value?.id) {
      const { error } = await supabase.from('profiles').update(payload).eq('id', profile.value.id)
      if (error) throw error
    } else {
      const { error } = await supabase.from('profiles').insert([
        {
          ...payload,
          user_id: user.value?.id || null
        }
      ])
      if (error) throw error
    }

    await syncAfterWrite()
    notifySuccess('Profil enregistré et publié avec succès.')
  } catch (err) {
    notifyError(err?.message || "Impossible d'enregistrer le profil.")
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="saveProfile">
    <!-- Identité principale -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-3">
        <div>
          <h2 class="font-headline-sm text-headline-sm text-primary">Identité &amp; Positionnement</h2>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            Informations affichées dans l'en-tête, la section Hero et le pied de page.
          </p>
        </div>
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input v-model="form.is_published" type="checkbox" class="rounded text-secondary focus:ring-secondary" />
          <span class="font-label-md text-label-md text-primary font-semibold">Profil public activé</span>
        </label>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Nom complet *</label>
          <input v-model="form.full_name" required type="text" placeholder="Ex. : Diomande Massa Jean Yves" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Nom court *</label>
          <input v-model="form.short_name" required type="text" placeholder="Ex. : Jean Yves" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="block font-label-md text-label-md text-primary font-semibold">Initiales *</label>
            <input v-model="form.initials" required maxlength="5" type="text" placeholder="Ex. : DMJY" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
          </div>
          <div class="space-y-1">
            <label class="block font-label-md text-label-md text-primary font-semibold">Code profil</label>
            <input v-model="form.profile_code" type="text" placeholder="ID: DM-2026-LAB" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Titre professionnel *</label>
          <input v-model="form.title" required type="text" placeholder="Ex. : Expert Contrôle Qualité & Microbiologie" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Sous-titre en-tête</label>
          <input v-model="form.subtitle" type="text" placeholder="Ex. : Expertise technique au service de l'industrie" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Présentation Hero</label>
          <textarea v-model="form.bio" rows="3" placeholder="Présentez brièvement votre profil, vos années d'expérience et vos domaines d'expertise..." class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm"></textarea>
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Résumé Pied de page</label>
          <textarea v-model="form.footer_bio" rows="3" placeholder="Résumé court affiché dans le pied de page du site..." class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm"></textarea>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Accroche Hero</label>
          <input v-model="form.hero_kicker" type="text" placeholder="Ex. : Disponible pour vos projets industriels" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Statut opérationnel</label>
          <input v-model="form.operational_status" type="text" placeholder="Ex. : En activité · BPL" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Site actuel (bandeau)</label>
          <input v-model="form.current_site_badge" type="text" placeholder="Ex. : Solibra · Bouaflé" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Disponibilité</label>
          <input v-model="form.availability_label" type="text" placeholder="Ex. : Disponible immédiatement" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Badge conformité</label>
          <input v-model="form.compliance_badge" type="text" placeholder="Ex. : Conforme HACCP" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Badge spécialité</label>
          <input v-model="form.specialty_badge" type="text" placeholder="Ex. : Microbiologie & QHSE" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
      </div>
    </section>

    <!-- Coordonnées -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-4">
      <h2 class="font-headline-sm text-headline-sm text-primary border-b border-surface-container pb-3">
        Coordonnées &amp; Réseaux
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Localisation principale</label>
          <input v-model="form.location" type="text" placeholder="Ex. : Bouaflé, Côte d'Ivoire" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Localisation secondaire</label>
          <input v-model="form.secondary_location" type="text" placeholder="Ex. : Abidjan, Côte d'Ivoire" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Email public</label>
          <input v-model="form.email" type="email" placeholder="Ex. : contact@exemple.com" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Téléphone principal</label>
          <input v-model="form.phone_primary" type="text" placeholder="Ex. : +225 07 00 00 00 00" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Téléphone secondaire</label>
          <input v-model="form.phone_secondary" type="text" placeholder="Ex. : +225 05 00 00 00 00" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">WhatsApp URL</label>
          <input v-model="form.whatsapp_url" type="url" placeholder="https://wa.me/2250700000000" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1 md:col-span-2">
          <label class="block font-label-md text-label-md text-primary font-semibold">LinkedIn URL</label>
          <input v-model="form.linkedin_url" type="url" placeholder="https://linkedin.com/in/votre-profil" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
        <div class="space-y-1">
          <label class="block font-label-md text-label-md text-primary font-semibold">Mention âge / profil</label>
          <input v-model="form.age_label" type="text" placeholder="Ex. : 28 ans · Profil ingénieur" class="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-primary text-body-sm" />
        </div>
      </div>
    </section>

    <!-- Médias Supabase Storage -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-5">
      <h2 class="font-headline-sm text-headline-sm text-primary border-b border-surface-container pb-3">
        Photos &amp; CV (Supabase Storage)
      </h2>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <MediaUploader v-model="form.portrait_url" label="Photo de profil (Avatar)" folder="profiles/avatar" />
        <MediaUploader v-model="form.hero_photo_url" label="Photo de couverture (Hero)" folder="profiles/cover" />
        <MediaUploader
          v-model="form.cv_image_url"
          label="CV / Document"
          folder="profiles/cv"
          accept="image/*,application/pdf"
          hint="Image JPG/PNG ou PDF (max 5 Mo)."
        />
      </div>
    </section>

    <!-- Indicateurs du profil (home_metrics) -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-4">
      <div class="flex items-center justify-between border-b border-surface-container pb-3">
        <div>
          <h2 class="font-headline-sm text-headline-sm text-primary">Indicateurs du profil (Accueil)</h2>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            Cartes KPI affichées sous le Hero (IND-01 à IND-04).
          </p>
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-label-md text-label-md font-semibold hover:bg-surface-container"
          @click="addMetric"
        >
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>Ajouter un indicateur</span>
        </button>
      </div>

      <div v-if="form.home_metrics.length" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="(metric, idx) in form.home_metrics"
          :key="idx"
          class="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-3"
        >
          <div class="flex items-center justify-between">
            <span class="font-code-metric text-code-metric text-secondary font-bold">Indicateur #{{ idx + 1 }}</span>
            <button type="button" class="text-error text-label-sm font-semibold hover:underline" @click="removeMetric(idx)">
              Retirer
            </button>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <input v-model="metric.code" type="text" placeholder="IND-01" class="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model="metric.value" type="text" placeholder="Valeur (3+)" class="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model="metric.icon" type="text" placeholder="Icône Material" class="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
          </div>
          <div class="grid grid-cols-3 gap-2">
            <input v-model="metric.label" type="text" placeholder="Libellé" class="col-span-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model.number="metric.progress" type="number" min="0" max="100" placeholder="%" class="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
          </div>
          <input v-model="metric.description" type="text" placeholder="Description courte" class="w-full px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
        </div>
      </div>
      <p v-else class="text-body-sm text-on-surface-variant">Aucun indicateur configuré.</p>
    </section>

    <!-- Piliers de compétences (core_pillars) -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-4">
      <div class="flex items-center justify-between border-b border-surface-container pb-3">
        <div>
          <h2 class="font-headline-sm text-headline-sm text-primary">Piliers de compétences</h2>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            Blocs d'architecture du savoir-faire sur la page d'accueil.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-label-md text-label-md font-semibold hover:bg-surface-container"
          @click="addPillar"
        >
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>Ajouter un pilier</span>
        </button>
      </div>

      <div v-if="form.core_pillars.length" class="space-y-4">
        <div
          v-for="(pillar, idx) in form.core_pillars"
          :key="idx"
          class="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-3"
        >
          <div class="flex items-center justify-between">
            <span class="font-code-metric text-code-metric text-secondary font-bold">Pilier #{{ idx + 1 }}</span>
            <button type="button" class="text-error text-label-sm font-semibold hover:underline" @click="removePillar(idx)">
              Retirer
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input v-model="pillar.id" type="text" placeholder="PILIER 01" class="px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model="pillar.icon" type="text" placeholder="Icône Material" class="px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model="pillar.title" type="text" placeholder="Titre du pilier" class="sm:col-span-2 px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
          </div>
          <textarea v-model="pillar.description" rows="2" placeholder="Description" class="w-full px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm"></textarea>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input v-model="pillar.tagsTitle" type="text" placeholder="Titre des tags" class="px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
            <input v-model="pillar.tagsText" type="text" placeholder="Tags séparés par des virgules" class="sm:col-span-2 px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/40 text-body-sm" />
          </div>
        </div>
      </div>
      <p v-else class="text-body-sm text-on-surface-variant">Aucun pilier configuré.</p>
    </section>

    <div class="flex justify-end">
      <button
        type="submit"
        :disabled="saving"
        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold shadow-md transition-colors disabled:opacity-60"
      >
        <span class="material-symbols-outlined text-[20px]">{{ saving ? 'progress_activity' : 'save' }}</span>
        <span>{{ saving ? 'Enregistrement...' : 'Enregistrer le profil' }}</span>
      </button>
    </div>
  </form>
</template>
