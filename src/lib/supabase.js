import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uwhounjbafzyfmgylkpb.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3aG91bmpiYWZ6eWZtZ3lsa3BiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI1MjQ1NjEsImV4cCI6MjA5ODEwMDU2MX0.VAnJV3qBOn5vQ78YdGlk7G5qVrXghwaDovk38WAyy4s";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);