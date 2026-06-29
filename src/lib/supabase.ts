import { createBrowserClient } from "@supabase/auth-helpers-nextjs";
import { getMockSupabaseClient } from "./mockSupabase";

const useLocalMock = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === 'local';

export const supabase = useLocalMock
  ? (getMockSupabaseClient() as any)
  : createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );