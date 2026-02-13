import { create } from "zustand";

interface Profile {
  id: string;
  nickname: string | null;
  avatar_url: string | null;
}

interface ProfileState {
  profile: Profile | null;
  isInitialized: boolean;

  setProfile: (profile: Profile | null) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  isInitialized: false,

  setProfile: (profile) =>
    set({
      profile,
      isInitialized: true,
    }),
}));
