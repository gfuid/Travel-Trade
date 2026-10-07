import { createClient, SupabaseClient } from '@supabase/supabase-js';

const STORAGE_KEY_SETTINGS = 'travel_trade_cloud_settings';

export interface SupabaseConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

let cachedClient: SupabaseClient | null = null;
let lastUsedUrl = '';
let lastUsedKey = '';

export function getStoredSupabaseConfig(): SupabaseConfig {
  let envUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
  let envKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '').trim();

  // If not in .env, check localStorage settings saved via Admin Dashboard
  if (!envUrl || !envKey) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.supabaseUrl) envUrl = parsed.supabaseUrl.trim();
        if (parsed.supabaseAnonKey) envKey = parsed.supabaseAnonKey.trim();
      }
    } catch {
      // ignore
    }
  }

  return {
    supabaseUrl: envUrl,
    supabaseAnonKey: envKey
  };
}

export function isSupabaseConfigured(): boolean {
  const { supabaseUrl, supabaseAnonKey } = getStoredSupabaseConfig();
  return Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('https://') &&
    supabaseUrl.includes('.supabase.co') &&
    supabaseAnonKey.length > 20
  );
}

export function getSupabase(): SupabaseClient | null {
  const { supabaseUrl, supabaseAnonKey } = getStoredSupabaseConfig();

  if (!supabaseUrl || !supabaseAnonKey || !isSupabaseConfigured()) {
    return null;
  }

  if (cachedClient && lastUsedUrl === supabaseUrl && lastUsedKey === supabaseAnonKey) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
    lastUsedUrl = supabaseUrl;
    lastUsedKey = supabaseAnonKey;
    return cachedClient;
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
    return null;
  }
}

export async function testSupabaseConnection(
  customUrl?: string,
  customKey?: string
): Promise<{ success: boolean; message: string; blogCount?: number }> {
  const url = (customUrl || getStoredSupabaseConfig().supabaseUrl || '').trim();
  const key = (customKey || getStoredSupabaseConfig().supabaseAnonKey || '').trim();

  if (!url || !key) {
    return { success: false, message: 'Please provide both Supabase URL and Anon Key' };
  }

  try {
    const client = createClient(url, key);
    const { data, error, count } = await client
      .from('blogs')
      .select('id', { count: 'exact', head: false })
      .limit(1);

    if (error) {
      if (error.code === '42P01' || error.message.includes('relation "blogs" does not exist')) {
        return {
          success: false,
          message: 'Connected to Supabase successfully, but the "blogs" table is not created yet! Please run the SQL schema in Supabase SQL editor.'
        };
      }
      return { success: false, message: `Connection error: ${error.message}` };
    }

    return {
      success: true,
      message: 'Connected to Supabase database successfully!',
      blogCount: count ?? data?.length ?? 0
    };
  } catch (err: any) {
    return { success: false, message: `Failed to connect: ${err.message}` };
  }
}
