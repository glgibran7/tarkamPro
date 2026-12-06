import { AppError } from './errors/app-error.js'

function isLocalHost(hostname) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
}

function getPublicKeyType(key) {
  if (key.startsWith('sb_publishable_')) return 'publishable'
  if (key.startsWith('sb_secret_')) return 'service_role'

  const parts = key.split('.')
  if (parts.length !== 3) return 'invalid'

  try {
    const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const decoded = JSON.parse(atob(payload.padEnd(Math.ceil(payload.length / 4) * 4, '=')))
    if (decoded.role === 'service_role') return 'service_role'
    if (decoded.role === 'anon') return 'anon'
    return 'invalid'
  } catch {
    return 'invalid'
  }
}

function getSupabaseConfig(environment = import.meta.env) {
  const urlValue = environment.VITE_SUPABASE_URL?.trim()
  const publicKey = environment.VITE_SUPABASE_ANON_KEY?.trim()
  const missing = []

  if (!urlValue) missing.push('VITE_SUPABASE_URL')
  if (!publicKey) missing.push('VITE_SUPABASE_ANON_KEY')
  if (missing.length > 0) {
    throw new AppError({
      code: 'APP_ENV_MISSING',
      userMessage: `Konfigurasi Supabase belum lengkap (${missing.join(', ')}). Salin .env.example ke .env.local lalu isi nilainya.`,
    })
  }

  let url
  try {
    url = new URL(urlValue)
  } catch (cause) {
    throw new AppError({ code: 'APP_ENV_INVALID_URL', userMessage: 'VITE_SUPABASE_URL harus berupa URL yang valid.', cause })
  }

  if (!['http:', 'https:'].includes(url.protocol) || (url.protocol === 'http:' && !isLocalHost(url.hostname)) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new AppError({ code: 'APP_ENV_INVALID_URL', userMessage: 'VITE_SUPABASE_URL harus menggunakan HTTPS, kecuali untuk Supabase lokal.' })
  }

  const keyType = getPublicKeyType(publicKey)
  if (keyType === 'service_role') {
    throw new AppError({ code: 'APP_SUPABASE_SECRET_KEY_FORBIDDEN', userMessage: 'Service Role Key tidak boleh digunakan pada frontend. Gunakan publishable key atau anon key.' })
  }
  if (keyType === 'invalid') {
    throw new AppError({ code: 'APP_SUPABASE_PUBLIC_KEY_INVALID', userMessage: 'VITE_SUPABASE_ANON_KEY harus berupa Supabase Publishable Key atau legacy anon key yang valid.' })
  }

  return { url: url.toString().replace(/\/$/, ''), publicKey }
}

export { getSupabaseConfig }
