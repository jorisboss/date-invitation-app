import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const insertDateResponse = async (
  activity: string,
  selectedDate: Date,
  selectedTime: string
) => {
  const { data, error } = await supabase
    .from('date_responses')
    .insert([
      {
        activity,
        selected_date: selectedDate.toISOString().split('T')[0],
        selected_time: selectedTime,
      },
    ])
    .select()

  if (error) throw error
  return data
}

export const fetchAllResponses = async () => {
  const { data, error } = await supabase
    .from('date_responses')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}
