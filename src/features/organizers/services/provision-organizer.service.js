import { getSupabaseClient } from '../../../lib/supabase/client.js'

async function provisionOrganizer(input) {
  const { data, error } = await getSupabaseClient().functions.invoke('provision-organizer', { body: input })
  if (error) throw error
  if (data?.error) throw new Error(data.error)
  return data
}

export { provisionOrganizer }
