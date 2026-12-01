import { reactive, ref } from 'vue'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Gère la validation, la protection anti-double-envoi et l'enregistrement
 * d'un message de contact dans la table Supabase `contact_messages`.
 */
export function useContactForm({
  sourcePage = 'home',
  defaultSubject = '',
  subjectLabels = {}
} = {}) {
  const form = reactive({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: ''
  })

  const submitting = ref(false)
  const submitted = ref(false)
  const errorMessage = ref('')
  const lastSubmitted = ref(null)

  function resetFields() {
    form.name = ''
    form.company = ''
    form.email = ''
    form.phone = ''
    form.subject = defaultSubject
    form.message = ''
  }

  function resetAll() {
    resetFields()
    submitted.value = false
    errorMessage.value = ''
    lastSubmitted.value = null
  }

  function validate() {
    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    const cleanSubject = (subjectLabels[form.subject] || form.subject || '').trim()
    const cleanMessage = form.message.trim()

    if (!cleanName) {
      return { valid: false, error: 'Veuillez renseigner votre nom.' }
    }
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return { valid: false, error: 'Veuillez saisir une adresse email valide.' }
    }
    if (!cleanSubject) {
      return { valid: false, error: "Veuillez sélectionner ou saisir l'objet de votre demande." }
    }
    if (cleanMessage.length < 5) {
      return { valid: false, error: 'Veuillez saisir un message détaillé (au moins 5 caractères).' }
    }

    return {
      valid: true,
      payload: {
        sender_name: cleanName,
        company: form.company.trim(),
        email: cleanEmail,
        phone: form.phone.trim(),
        subject: cleanSubject,
        message: cleanMessage,
        source_page: sourcePage,
        status: 'new'
      }
    }
  }

  async function submitForm() {
    if (submitting.value) {
      return false
    }

    errorMessage.value = ''
    const check = validate()
    if (!check.valid) {
      errorMessage.value = check.error
      return false
    }

    if (!isSupabaseConfigured || !supabase) {
      errorMessage.value = 'Le service de messagerie Supabase est momentanément indisponible.'
      return false
    }

    submitting.value = true
    try {
      const { error } = await supabase.from('contact_messages').insert([check.payload])
      if (error) {
        throw error
      }

      lastSubmitted.value = {
        name: check.payload.sender_name,
        subject: check.payload.subject,
        message: check.payload.message
      }
      resetFields()
      submitted.value = true
      return true
    } catch (err) {
      submitted.value = false
      errorMessage.value =
        err?.message || "Une erreur est survenue lors de l'enregistrement de votre message. Veuillez réessayer."
      return false
    } finally {
      submitting.value = false
    }
  }

  return {
    form,
    submitting,
    submitted,
    errorMessage,
    lastSubmitted,
    submitForm,
    resetAll
  }
}
