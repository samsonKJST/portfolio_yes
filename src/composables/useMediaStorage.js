import { supabase } from '../lib/supabase'

export const MEDIA_BUCKET = 'portfolio-media'
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 Mo

function sanitizeFilename(name) {
  return String(name || 'fichier')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function extractStoragePathFromUrl(url) {
  if (!url || typeof url !== 'string') return null
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`
  const idx = url.indexOf(marker)
  if (idx === -1) return null
  return decodeURIComponent(url.slice(idx + marker.length).split('?')[0])
}

export async function uploadMediaFile(file, folder = 'general') {
  if (!supabase) {
    throw new Error('Client Supabase non configuré.')
  }
  if (!file) {
    throw new Error('Aucun fichier sélectionné.')
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('Le fichier dépasse la limite autorisée de 5 Mo.')
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/svg+xml',
    'image/gif',
    'application/pdf'
  ]
  if (file.type && !allowedTypes.includes(file.type)) {
    throw new Error('Format non supporté. Utilisez JPG, PNG, WebP, SVG, GIF ou PDF.')
  }

  const cleanFolder = sanitizeFilename(folder) || 'general'
  const cleanName = sanitizeFilename(file.name) || 'media'
  const path = `${cleanFolder}/${Date.now()}-${cleanName}`

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (uploadError) {
    if (uploadError.message?.toLowerCase().includes('bucket not found')) {
      throw new Error(
        `Le bucket "${MEDIA_BUCKET}" n'existe pas encore dans Supabase Storage. Exécutez supabase_storage.sql dans votre SQL Editor.`
      )
    }
    throw uploadError
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
  return {
    path,
    publicUrl: data.publicUrl
  }
}

export async function removeMediaByUrl(url) {
  if (!supabase) return false
  const storagePath = extractStoragePathFromUrl(url)
  if (!storagePath) return false

  const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([storagePath])
  if (error) {
    throw error
  }
  return true
}
