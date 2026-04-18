import { createRouteSupabaseClient } from '@/lib/supabase-route'
import { generateInvoiceItems } from '@/lib/invoice-generator'
import { generateInvoiceNumber } from '@/lib/utils'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const supabase = await createRouteSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  const { data: project, error: projectError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', body.project_id)
    .eq('user_id', user.id)
    .single()

  if (projectError || !project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 })
  }

  const { items, subtotal, taxAmount, total } = generateInvoiceItems({
    projectName: project.project_name,
    billingType: project.billing_type,
    billingPeriod: body.billing_period,
    hourlyRate: project.hourly_rate,
    hours: body.hours,
    monthlyRate: project.monthly_rate,
    fixedAmount: body.fixed_amount,
  })

  const { data, error } = await supabase
    .from('invoices')
    .insert({
      user_id: user.id,
      project_id: body.project_id,
      invoice_number: generateInvoiceNumber(),
      billing_period: body.billing_period,
      items,
      subtotal,
      tax_amount: taxAmount,
      total,
      due_date: body.due_date,
      status: 'draft',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}
