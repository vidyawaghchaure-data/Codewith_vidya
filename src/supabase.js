import { createClient } from "@supabase/supabase-js";

/* Supabase > Project Settings > API */
const SUPABASE_URL = "https://krleaqijtnfotibqqzpl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_1ALDniJ0HjiS8rbnkWu4tw_8bu9_ZtC";

export const SUPABASE_ON = !SUPABASE_URL.startsWith("PASTE") && !SUPABASE_ANON_KEY.startsWith("PASTE");
export const supabase = SUPABASE_ON ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
