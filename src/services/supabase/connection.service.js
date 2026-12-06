import { getSupabaseConfig } from '../../lib/env.js'
import { getSupabaseClient } from '../../lib/supabase/client.js'
import { toAppError } from '../../utils/error-handler.js'

async function testSupabaseConnection() {
  try {
    const { url, publicKey } = getSupabaseConfig()
    getSupabaseClient()
    const controller = new AbortController()
    const timeoutId = globalThis.setTimeout(() => controller.abort(), 10000)
    let response

    try {
      response = await fetch(`${url}/auth/v1/health`, {
        headers: { apikey: publicKey, Accept: 'application/openapi+json' },
        signal: controller.signal,
      })
    } finally {
      globalThis.clearTimeout(timeoutId)
    }

    await response.body?.cancel()
    if (!response.ok) {
      const error = new Error('Supabase endpoint returned an unsuccessful response.')
      error.status = response.status
      throw error
    }

    return { success: true, data: { reachable: true, status: response.status }, error: null }
  } catch (error) {
    const appError = toAppError(error)
    return { success: false, data: null, error: { message: appError.userMessage, code: appError.code } }
  }
}

export { testSupabaseConnection }
