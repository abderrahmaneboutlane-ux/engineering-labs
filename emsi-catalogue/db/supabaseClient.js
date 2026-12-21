import { createClient } from '@supabase/supabase-js';
import AsyncStorage from 'expo-sqlite/kv-store';
import 'react-native-url-polyfill/auto';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error('Supabase URL/key missing from .env');

export const supabase = createClient(url, key, {
  auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
});

export async function ajouterCommandeSupabase(items, total, date) {
  const row = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, date, total, contenu: items };
  const { data, error } = await supabase.from('commandes').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function lireCommandesSupabase() {
  const { data, error } = await supabase.from('commandes').select('*').order('date', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function supprimerCommandeSupabase(id) {
  const { error } = await supabase.from('commandes').delete().eq('id', String(id));
  if (error) throw error;
}
