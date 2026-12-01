import { ref } from 'vue'

const toasts = ref([])
let nextId = 1

export function useToast() {
  function pushToast({ type = 'success', title = '', message = '', duration = 4500 }) {
    const id = nextId++
    toasts.value.push({ id, type, title, message })
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
    return id
  }

  function removeToast(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    toasts,
    removeToast,
    notifySuccess: (message, title = 'Opération réussie') =>
      pushToast({ type: 'success', title, message }),
    notifyError: (message, title = 'Erreur') =>
      pushToast({ type: 'error', title, message, duration: 6500 })
  }
}
