import { createClient } from "@supabase/supabase-js";

/* PASTE YOUR SUPABASE DETAILS HERE (Supabase > Project Settings > API) */
const SUPABASE_URL = "https://krleaqijtnfotibqqzpl.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_1ALDniJ0HjiS8rbnkWu4tw_8bu9_ZtC";

export const SUPABASE_ON = !SUPABASE_URL.startsWith("https://krleaqijtnfotibqqzpl.supabase.co/rest/v1/") && !SUPABASE_ANON_KEY.startsWith("sb_publishable_1ALDniJ0HjiS8rbnkWu4tw_8bu9_ZtC");
export const supabase = SUPABASE_ON ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
