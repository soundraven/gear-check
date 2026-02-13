"use client"

import { Button } from "@/components/ui/button"
import { signInWithOAuthAction } from "@/lib/actions/auth"
import Image from "next/image"

export default function SignInPage() { 
  return (
    <div className="flex flex-col gap-4">
      <Button 
        variant="outline" 
        className="w-full flex items-center justify-center gap-2 bg-white text-[#1f1f1f] border-[#dadce0] hover:bg-[#f8f9fa]"
        onClick={() => signInWithOAuthAction('google')}
      >
        {/* <img src="/icons/google-logo.svg" className="w-4 h-4" alt="Google" /> */}
        Google로 로그인
      </Button>

      <Button 
        className="w-full flex items-center justify-center gap-2 bg-[#FEE500] text-[#000000] hover:bg-[#FEE500]/90 border-none"
        onClick={() => signInWithOAuthAction('kakao')}
      >
        {/* <img src="/icons/kakao-symbol.svg" className="w-4 h-4" alt="Kakao" /> */}
        카카오 로그인
      </Button>
    </div>
  )
}