"use client"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { signUpAction } from "@/lib/actions/auth"
import { signUpSchema } from "@/lib/validations/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useActionState, useTransition } from "react"
import { useForm } from "react-hook-form"
import z from "zod"



export default function SignUpPage() { 
  const [state, formAction] = useActionState(signUpAction, null)
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "", password: "", confirmPassword: ""
    }
  })

  const onSubmit = (values: z.infer<typeof signUpSchema>) => { 
    const formData = new FormData()
    Object.entries(values).forEach(([key, value]) => formData.append(key, value));
    
    startTransition(() => {
      formAction(formData);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl><Input {...field} disabled={isPending} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>패스워드</FormLabel>
              <FormControl><Input {...field} disabled={isPending} type="password" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>비밀번호 확인</FormLabel>
              <FormControl><Input {...field} disabled={isPending} type="password" /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">회원가입</Button>
      </form>
</Form>
  )
}