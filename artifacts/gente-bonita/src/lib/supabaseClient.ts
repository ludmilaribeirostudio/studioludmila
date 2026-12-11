import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_KEYS = {
  publishable: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  secret: '',
};

const SUPABASE_URL_STORAGE_KEY = 'ludmila_supabase_url';
const SUPABASE_ANON_KEY_STORAGE_KEY = 'ludmila_supabase_anon_key';
export const SUPABASE_CONFIG_EVENT = 'ludmila-supabase-config-changed';

let supabaseInstance: SupabaseClient | null = null;
let cachedConfigSignature = '';

export function getSupabaseUrl(): string {
  try {
    return (
      localStorage.getItem(SUPABASE_URL_STORAGE_KEY) ||
      import.meta.env.VITE_SUPABASE_URL ||
      ''
    ).trim();
  } catch {
    return (import.meta.env.VITE_SUPABASE_URL || '').trim();
  }
}

export function getSupabaseAnonKey(): string {
  try {
    return (
      localStorage.getItem(SUPABASE_ANON_KEY_STORAGE_KEY) ||
      import.meta.env.VITE_SUPABASE_ANON_KEY ||
      ''
    ).trim();
  } catch {
    return (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
  }
}

export function setSupabaseUrl(url: string): void {
  try {
    const trimmed = url.trim();
    if (trimmed) {
      localStorage.setItem(SUPABASE_URL_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(SUPABASE_URL_STORAGE_KEY);
    }
    supabaseInstance = null;
    cachedConfigSignature = '';
    window.dispatchEvent(new Event(SUPABASE_CONFIG_EVENT));
  } catch (e) {
    console.warn('Erro ao salvar URL do Supabase:', e);
  }
}

export function setSupabaseAnonKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(SUPABASE_ANON_KEY_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(SUPABASE_ANON_KEY_STORAGE_KEY);
    }
    supabaseInstance = null;
    cachedConfigSignature = '';
    window.dispatchEvent(new Event(SUPABASE_CONFIG_EVENT));
  } catch (e) {
    console.warn('Erro ao salvar Anon Key do Supabase:', e);
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseAnonKey());
}

export function getSupabaseClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const anonKey = getSupabaseAnonKey();
  if (!url || !anonKey) return null;

  const signature = `${url}::${anonKey}`;
  if (!supabaseInstance || cachedConfigSignature !== signature) {
    try {
      supabaseInstance = createClient(url, anonKey);
      cachedConfigSignature = signature;
    } catch (e) {
      console.warn('Erro ao inicializar Supabase:', e);
      return null;
    }
  }
  return supabaseInstance;
}
