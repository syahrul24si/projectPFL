import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://aiphtlwilmmposlmopnb.supabase.co";
const supabaseKey = "sb_publishable_-WzdBy5sU5BL27eZhvtawQ_UIcsGz3C";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);