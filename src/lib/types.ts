import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper types
export interface WaitlistEntry {
  id: number;
  email: string;
  created_at: string;
}

export interface Invoice {
  id: string;
  user_id: string;
  filename: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  extracted_data: Record<string, any> | null;
  category: string | null;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}
