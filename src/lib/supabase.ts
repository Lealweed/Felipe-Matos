import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export interface MediaItem {
  id: string;
  title: string;
  description?: string;
  type: 'image' | 'video';
  url: string;
  storage_path: string;
  section: 'hero' | 'gallery' | 'specialties';
  specialty_index?: number;
  display_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}
