import { createClient } from '@supabase/supabase-js'
import { getSupabaseConfig } from '../env.js'

let client

function getSupabaseClient() {
  if (!client) {
    const { url, publicKey } = getSupabaseConfig()
    client = createClient(url, publicKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  }

  return client
}

export { getSupabaseClient }
