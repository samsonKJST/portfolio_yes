import { computed, ref } from 'vue'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const profile = ref(null)
const experiences = ref([])
const educations = ref([])
const certifications = ref([])
const skills = ref([])
const projects = ref([])

const loading = ref(false)
const error = ref(null)
const initialized = ref(false)

let activeRequest = null

function normalizeExperience(row) {
  const relationalSkills = Array.isArray(row.experience_skills)
    ? row.experience_skills
        .map((item) => item?.skill)
        .filter((s) => s && s.is_published)
    : []

  return {
    ...row,
    missions: Array.isArray(row.missions) ? row.missions : [],
    kpis: Array.isArray(row.kpis) ? row.kpis : [],
    media_items: Array.isArray(row.media_items) ? row.media_items : [],
    applied_skills: Array.isArray(row.applied_skills) ? row.applied_skills : [],
    relational_skills: relationalSkills
  }
}

function normalizeProject(row) {
  const relationalSkills = Array.isArray(row.project_skills)
    ? row.project_skills
        .map((item) => item?.skill)
        .filter((s) => s && s.is_published)
    : []

  return {
    ...row,
    tags: Array.isArray(row.tags) ? row.tags : [],
    metrics: row.metrics && typeof row.metrics === 'object' && !Array.isArray(row.metrics) ? row.metrics : {},
    relational_skills: relationalSkills
  }
}

function normalizeProfile(row) {
  if (!row) return null
  return {
    ...row,
    home_metrics: Array.isArray(row.home_metrics) ? row.home_metrics : [],
    core_pillars: Array.isArray(row.core_pillars) ? row.core_pillars : [],
    laboratory_telemetry:
      row.laboratory_telemetry &&
      typeof row.laboratory_telemetry === 'object' &&
      !Array.isArray(row.laboratory_telemetry)
        ? row.laboratory_telemetry
        : {}
  }
}

export async function fetchPortfolioData(force = false) {
  if (!isSupabaseConfigured || !supabase) {
    error.value = 'La configuration Supabase est manquante (.env).'
    initialized.value = true
    return
  }

  if (activeRequest && !force) {
    return activeRequest
  }

  if (initialized.value && !force && !error.value) {
    return
  }

  loading.value = true
  error.value = null

  activeRequest = (async () => {
    try {
      const [
        profileRes,
        experiencesRes,
        educationsRes,
        certificationsRes,
        skillsRes,
        projectsRes
      ] = await Promise.all([
        supabase
          .from('profiles')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: true })
          .limit(1)
          .maybeSingle(),
        supabase
          .from('experiences')
          .select('*, experience_skills(skill:skills(id, title, skill_type, category, is_published))')
          .eq('is_published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('educations')
          .select('*')
          .eq('is_published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('certifications')
          .select('*')
          .eq('is_published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('skills')
          .select('*')
          .eq('is_published', true)
          .order('display_order', { ascending: true }),
        supabase
          .from('projects')
          .select('*, project_skills(skill:skills(id, title, skill_type, category, is_published))')
          .eq('is_published', true)
          .order('display_order', { ascending: true })
      ])

      const firstError =
        profileRes.error ||
        experiencesRes.error ||
        educationsRes.error ||
        certificationsRes.error ||
        skillsRes.error ||
        projectsRes.error

      if (firstError) {
        throw firstError
      }

      profile.value = normalizeProfile(profileRes.data)
      experiences.value = (experiencesRes.data || []).map(normalizeExperience)
      educations.value = educationsRes.data || []
      certifications.value = certificationsRes.data || []
      skills.value = skillsRes.data || []
      projects.value = (projectsRes.data || []).map(normalizeProject)
      initialized.value = true
    } catch (err) {
      error.value = err?.message || 'Impossible de charger les données du portfolio depuis Supabase.'
    } finally {
      loading.value = false
      activeRequest = null
    }
  })()

  return activeRequest
}

export function usePortfolioData() {
  if (!initialized.value && !loading.value) {
    fetchPortfolioData()
  }

  const skillBars = computed(() => skills.value.filter((s) => s.skill_type === 'bar'))
  const labProtocols = computed(() => skills.value.filter((s) => s.skill_type === 'protocol'))
  const labInstruments = computed(() => skills.value.filter((s) => s.skill_type === 'instrument'))
  const domainSkills = computed(() => skills.value.filter((s) => s.skill_type === 'domain'))

  const currentExperience = computed(
    () => experiences.value.find((exp) => exp.is_current) || experiences.value[0] || null
  )

  const featuredExperiences = computed(() => {
    const featured = experiences.value.filter((exp) => exp.is_featured)
    return featured.length > 0 ? featured : experiences.value.slice(0, 2)
  })

  return {
    profile,
    experiences,
    educations,
    certifications,
    skills,
    projects,
    skillBars,
    labProtocols,
    labInstruments,
    domainSkills,
    currentExperience,
    featuredExperiences,
    loading,
    error,
    initialized,
    refreshPortfolioData: () => fetchPortfolioData(true)
  }
}
