import { createClient } from '@supabase/supabase-js';

export const getSupabaseServerClient = () => {
  const url = process.env.VITE_SUPABASE_URL || '';
  const key = process.env.VITE_SUPABASE_ANON_KEY || '';

  if (!url || !key) {
    return null;
  }

  return createClient(url, key);
};
