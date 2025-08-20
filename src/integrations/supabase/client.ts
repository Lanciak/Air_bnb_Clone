import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://kzmuwdtyqxplmslaknmo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6bXV3ZHR5cXhwbG1zbGFrbm1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyMDg0ODMsImV4cCI6MjA2ODc4NDQ4M30.ojRryTBcVgrLCVONToK-OaCgAulVupGaa6YJ5ksW-JQ";


export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});