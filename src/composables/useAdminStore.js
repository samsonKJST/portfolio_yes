import { computed, ref } from 'vue'
import { supabase } from '../lib/supabase'
import { fetchPortfolioData } from './usePortfolioData'

const profile = ref(null)
const experiences = ref([])
const educations = ref([])
const certifications = ref([])
const skills = ref([])
const projects = ref([])
const messages = ref([])

const loading = ref(false)
const error = ref(null)

export function useAdminStore() {
  async function loadAllAdminData() {
    if (!supabase) {
      error.value = 'Client Supabase non configuré.'
      return false
    }

    loading.value = true
    error.value = null
    try {
      const [
        profileRes,
        expRes,
        eduRes,
        certRes,
        skillRes,
        projRes,
        msgRes
      ] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: true }).limit(1).maybeSingle(),
        supabase
          .from('experiences')
          .select('*, experience_skills(skill_id)')
          .order('display_order', { ascending: true }),
        supabase.from('educations').select('*').order('display_order', { ascending: true }),
        supabase.from('certifications').select('*').order('display_order', { ascending: true }),
        supabase.from('skills').select('*').order('display_order', { ascending: true }),
        supabase
          .from('projects')
          .select('*, project_skills(skill_id)')
          .order('display_order', { ascending: true }),
        supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
      ])

      const firstErr =
        profileRes.error ||
        expRes.error ||
        eduRes.error ||
        certRes.error ||
        skillRes.error ||
        projRes.error ||
        msgRes.error

      if (firstErr) throw firstErr

      profile.value = profileRes.data || null
      experiences.value = (expRes.data || []).map((e) => ({
        ...e,
        linked_skill_ids: Array.isArray(e.experience_skills)
          ? e.experience_skills.map((x) => x.skill_id)
          : []
      }))
      educations.value = eduRes.data || []
      certifications.value = certRes.data || []
      skills.value = skillRes.data || []
      projects.value = (projRes.data || []).map((p) => ({
        ...p,
        linked_skill_ids: Array.isArray(p.project_skills)
          ? p.project_skills.map((x) => x.skill_id)
          : []
      }))
      messages.value = msgRes.data || []
      return true
    } catch (err) {
      error.value = err?.message || 'Erreur lors du chargement des données administrateur.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function syncAfterWrite() {
    await Promise.all([loadAllAdminData(), fetchPortfolioData(true)])
  }

  async function ensureProfileId() {
    if (profile.value?.id) return profile.value.id
    const { data, error: err } = await supabase
      .from('profiles')
      .select('id')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle()
    if (err) throw err
    if (!data?.id) {
      throw new Error("Veuillez d'abord créer le profil principal avant d'ajouter cet élément.")
    }
    return data.id
  }

  async function syncJunctionSkills(table, fkColumn, parentId, skillIds) {
    const { error: delErr } = await supabase.from(table).delete().eq(fkColumn, parentId)
    if (delErr) throw delErr

    const uniqueIds = Array.from(new Set((skillIds || []).filter(Boolean)))
    if (uniqueIds.length === 0) return

    const rows = uniqueIds.map((skillId) => ({
      [fkColumn]: parentId,
      skill_id: skillId
    }))
    const { error: insErr } = await supabase.from(table).insert(rows)
    if (insErr) throw insErr
  }

  const stats = computed(() => ({
    experiences: experiences.value.length,
    educations: educations.value.length,
    certifications: certifications.value.length,
    skills: skills.value.length,
    projects: projects.value.length,
    messages: messages.value.length,
    unreadMessages: messages.value.filter((m) => m.status === 'new').length
  }))

  const recentMessages = computed(() => messages.value.slice(0, 5))

  return {
    profile,
    experiences,
    educations,
    certifications,
    skills,
    projects,
    messages,
    loading,
    error,
    stats,
    recentMessages,
    loadAllAdminData,
    syncAfterWrite,
    ensureProfileId,
    syncJunctionSkills
  }
}
