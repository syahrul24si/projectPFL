import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession]   = useState(undefined);
  const [profile, setProfile]   = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  async function fetchProfile(userId) {
    setLoadingProfile(true);
    // Gunakan maybeSingle() agar tidak error jika ada duplikat atau tidak ada data
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    if (!error && data) {
      setProfile(data);
    } else {
      // Jika gagal fetch (misal RLS block), coba buat profile baru
      if (!error) {
        // data null = belum ada profile, insert manual
        await supabase.from("profiles").insert([{
          id: userId,
          full_name: "",
          role: "member",
          tier: "Bronze",
          points: 0,
        }]);
        // Fetch ulang
        const { data: newData } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userId)
          .maybeSingle();
        if (newData) setProfile(newData);
      }
    }
    setLoadingProfile(false);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const isAdmin  = profile?.role === "admin";
  const isMember = profile?.role === "member";

  return (
    <AuthContext.Provider value={{ session, profile, loadingProfile, isAdmin, isMember }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
