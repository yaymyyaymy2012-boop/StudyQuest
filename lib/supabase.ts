import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types (vereenvoudigd)
export type Subject = {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
};

export type Chapter = {
  id: string;
  subject_id: string;
  title: string;
  order_index: number;
  created_at: string;
};

export type Lesson = {
  id: string;
  chapter_id: string;
  title: string;
  order_index: number;
  questions: any[];
  completed: boolean;
};

export type Profile = {
  id: string;
  username: string;
  xp: number;
  coins: number;
  streak: number;
  last_study_date: string | null;
  owned_items: string[];
  equipped_items: string[];
};
