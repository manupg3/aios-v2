import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let payload: Record<string, unknown>
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  // Honeypot — silently accept and drop. Bots see success, no row inserted.
  if (typeof payload.website === 'string' && payload.website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 })
  }

  const company = typeof payload.company === 'string' ? payload.company.trim() || null : null
  const role = typeof payload.role === 'string' ? payload.role.trim() || null : null
  const budget = typeof payload.budget === 'string' ? payload.budget.trim() || null : null

  const supabase = await createClient()
  const { error } = await supabase
    .from('leads')
    .insert({ name, email, company, role, budget, message, source: 'landing-aios' })

  if (error) {
    console.error('[contact] insert failed:', error)
    return NextResponse.json({ ok: false, error: 'Could not save lead' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
