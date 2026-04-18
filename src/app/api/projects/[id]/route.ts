import { createRouteSupabaseClient } from '@/lib/supabase-route'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/projects/[id]'>
) {
  const { id } = await ctx.params
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(
  request: NextRequest,
  ctx: RouteContext<'/api/projects/[id]'>
) {
  const { id } = await ctx.params
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  const { data, error } = await supabase
    .from('projects')
    .update({
      client_name: body.client_name,
      client_address: body.client_address,
      project_name: body.project_name,
      hourly_rate: body.hourly_rate,
      monthly_rate: body.monthly_rate,
      billing_type: body.billing_type,
      tax_rate: body.tax_rate,
      status: body.status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(
  _req: NextRequest,
  ctx: RouteContext<'/api/projects/[id]'>
) {
  const { id } = await ctx.params
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return new NextResponse(null, { status: 204 })
}
