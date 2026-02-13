"use server"

import { signUpSchema } from "@/lib/validations/auth"
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"

export type SignUpState = {
  error?: string | null
  success?: boolean
  data?: any
}

export async function signUpAction(prevState: SignUpState | null, formData: FormData): Promise<SignUpState> {
  const supabase = await createClient()

  // formData를 객체로 변환
  const rawData = Object.fromEntries(formData.entries())
  
  // 서버 측에서 Zod 검증 실행
  const validatedFields = signUpSchema.safeParse(rawData)

  // 검증 실패 시 즉시 에러 반환
  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.confirmPassword?.[0] || "입력값을 확인해주세요.",
      success: false,
    };
  }
  
  const { email, password } = validatedFields.data;


  const { data, error } = await supabase.auth.signUp({
    email, password, options: {
    // 이 경로가 이메일 링크의 도착지
    emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/callback`,
  },
  })

  if (error) {
    return { error: error.message, success: false };
  }

  return { data, success: true, error: null };
}

export async function signInWithOAuthAction(provider: 'google' | 'kakao') { 
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/callback`,
    },
  })

  if (data.url) { 
    redirect(data.url)
  }
}