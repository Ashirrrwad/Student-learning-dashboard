import { createClient } from '@supabase/supabase-js';

// Retrieve keys from in-app localStorage overrides or fallback to standard environment keys
const getCredentials = () => {
  let url = '';
  let key = '';

  if (typeof window !== 'undefined') {
    url = window.localStorage.getItem('VITE_SUPABASE_URL') || '';
    key = window.localStorage.getItem('VITE_SUPABASE_ANON_KEY') || '';
  }

  if (!url) {
    url = ((import.meta as any).env?.VITE_SUPABASE_URL as string) || '';
  }
  if (!key) {
    key = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) || '';
  }

  return { url, key };
};

/**
 * Checks if Supabase credentials are valid and present.
 */
export const hasSupabaseCredentials = (): boolean => {
  const { url, key } = getCredentials();
  return typeof url === 'string' && 
         url.trim() !== '' && 
         typeof key === 'string' && 
         key.trim() !== '';
};

/**
 * Lazy-initialized Supabase client to prevent startup crashes when keys are missing.
 */
let supabaseInstance: ReturnType<typeof createClient> | null = null;

export const getSupabaseClient = () => {
  const { url, key } = getCredentials();
  
  if (!url || !key) {
    throw new Error('Supabase URL and Anon Key are not configured.');
  }

  // Always recreate instance if the configuration parameters change dynamically
  if (!supabaseInstance) {
    supabaseInstance = createClient(url, key);
  }

  return supabaseInstance;
};

/**
 * Forces reconstitution of the Supabase client when details are dynamically modified in setting dashboards.
 */
export const resetSupabaseClientInstance = () => {
  supabaseInstance = null;
};
