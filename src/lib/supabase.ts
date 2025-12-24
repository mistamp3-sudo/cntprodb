import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if we have real Supabase credentials
export const hasSupabaseConfig = !!(
  supabaseUrl && 
  supabaseAnonKey &&
  supabaseUrl !== 'https://placeholder.supabase.co' &&
  supabaseUrl.startsWith('https://') &&
  supabaseAnonKey !== 'placeholder-key'
);

// Only create client if we have valid credentials
export const supabase = hasSupabaseConfig 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Types for our news system
export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  source_url: string;
  source_name: string;
  author: string | null;
  category: string;
  image_url: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
  is_featured: boolean;
  is_trending: boolean;
  view_count: number;
  like_count: number;
  comment_count: number;
  tags: string[];
  ai_summary: string | null;
  status: 'draft' | 'published' | 'archived';
  source_id: string | null;
  engagement_score?: number;
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  rss_url: string | null;
  logo_url: string | null;
  is_active: boolean;
  last_fetched_at: string | null;
  created_at: string;
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  icon: string;
  sort_order: number;
  created_at: string;
}