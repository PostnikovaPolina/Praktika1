import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jkofdjwuwvvjimmhikrh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_l6Ah3sVrjA8wAf3hUWJNlQ_o6pFjCBS';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
