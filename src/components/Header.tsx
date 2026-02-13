"use client"


import { useProfileStore } from "@/stores/profileStore";
import Link from "next/link";

export default function Header() { 
  const profile = useProfileStore((store) => store.profile)
  const isInitialized = useProfileStore((store) => store.isInitialized)

  return (
    <header className="sticky top-0 z-20 flex  border-b bg-white p-4 justify-between items-center">
      <Link href="/" className="text-brand-600 text-xl font-bold">
        GearCheck
      </Link>

      {!isInitialized ? (
        <div className="w-20 h-4 bg-gray-100 animate-pulse rounded" />
      ) : (
        profile && (
          <div className="text-sm">
            {profile.nickname}님, 어서오세요
          </div>
        )
      )}
    </header>
  )
}