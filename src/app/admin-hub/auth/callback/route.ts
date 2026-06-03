import { NextResponse } from 'next/server'
import type { EmailOtpType } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

const OTP_TYPES: EmailOtpType[] = ['magiclink', 'signup', 'invite', 'recovery', 'email_change', 'email']

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const next = searchParams.get('next') ?? '/'

  const code = searchParams.get('code')
  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) {
      console.error('[admin auth/callback] exchangeCodeForSession:', error)
      return NextResponse.redirect(`${origin}/login?error=callback`)
    }
    return NextResponse.redirect(`${origin}${next}`)
  }

  const tokenHash = searchParams.get('token_hash')
  const rawType = searchParams.get('type')
  if (tokenHash && rawType && (OTP_TYPES as string[]).includes(rawType)) {
    const supabase = await createClient()
    const { error } = await supabase.auth.verifyOtp({
      type: rawType as EmailOtpType,
      token_hash: tokenHash,
    })
    if (error) {
      console.error('[admin auth/callback] verifyOtp:', error)
      return NextResponse.redirect(`${origin}/login?error=callback`)
    }
    return NextResponse.redirect(`${origin}${next}`)
  }

  return NextResponse.redirect(`${origin}/login?error=callback`)
}
