import { createRouteSupabaseClient } from '@/lib/supabase-route'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  const { data, error } = await supabase
    .from('projects')
    .insert({
      user_id: user.id,
      client_name: body.client_name,
      client_address: body.client_address || null,
      project_name: body.project_name,
      hourly_rate: body.hourly_rate || null,
      monthly_rate: body.monthly_rate || null,
      billing_type: body.billing_type,
      tax_rate: body.tax_rate ?? 0.1,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
