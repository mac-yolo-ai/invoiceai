import type { InvoiceItem } from '@/types'

export function generateInvoiceItems(params: {
  projectName: string
  billingType: string
  billingPeriod: string
  hourlyRate?: number | null
  hours?: number
  monthlyRate?: number | null
  fixedAmount?: number
}): { items: InvoiceItem[]; subtotal: number; taxAmount: number; total: number } {
  const items: InvoiceItem[] = []

  if (params.billingType === 'hourly' && params.hourlyRate && params.hours) {
    items.push({
      description: `${params.projectName} - ${params.billingPeriod} 稼働分`,
      quantity: params.hours,
      unit_price: params.hourlyRate,
      amount: params.hourlyRate * params.hours,
    })
  } else if (params.billingType === 'monthly' && params.monthlyRate) {
    items.push({
      description: `${params.projectName} - ${params.billingPeriod} 月額報酬`,
      quantity: 1,
      unit_price: params.monthlyRate,
      amount: params.monthlyRate,
    })
  } else if (params.billingType === 'fixed' && params.fixedAmount) {
    items.push({
      description: `${params.projectName} - ${params.billingPeriod}`,
      quantity: 1,
      unit_price: params.fixedAmount,
      amount: params.fixedAmount,
    })
  }

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const taxAmount = Math.floor(subtotal * 0.1)
  const total = subtotal + taxAmount

  return { items, subtotal, taxAmount, total }
}
