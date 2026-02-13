"use client";

import { useEffect } from "react";
import { createClient } from "@/utils/supabase/client"; // 프로젝트 설정에 따른 경로
import { useProfileStore } from "@/stores/profileStore";

export default function ProfileInitializer() {
  const setProfile = useProfileStore((state) => state.setProfile);
  const supabase = createClient();

  useEffect(() => {
    const fetchAndSetProfile = async () => { 
      const { data, error } = await supabase.from("profiles").select("*").single()
      if (error) {
        console.error('Error fetching profile:', error.message);
        setProfile(null);
        return;
      }
      setProfile(data)
    }

    fetchAndSetProfile()
    
  }, []);

  return null;
}