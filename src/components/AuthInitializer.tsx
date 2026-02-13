"use client";

import { useAuthStore } from "@/stores/authStore";
import { createClient } from "@/utils/supabase/client";
import { useEffect } from "react";

export default function AuthInitializer() { 
  const supabase = createClient()
  const setSession = useAuthStore((store) => store.setSession)

  useEffect(() => { 
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { 
      setSession(session)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return null
}