import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wmdobltpxssovzfpxfki.supabase.co'
// Using the modern publishable key
const supabaseKey = 'sb_publishable_ra8AReXdo2Ob_zBVYUfvAw_m-rx9YfZ'
export const supabase = createClient(supabaseUrl, supabaseKey)
