export type BillingType = 'hourly' | 'fixed' | 'monthly'
export type SubscriptionPlan = 'free' | 'pro'
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue'
export type ContractStatus = 'draft' | 'sent' | 'signed'
export type ProjectStatus = 'active' | 'completed' | 'archived'

export interface User {
  id: string
  email: string
  business_name: string | null
  representative_name: string | null
  invoice_number: string | null
  bank_info: BankInfo | null
  subscription_plan: SubscriptionPlan
  stripe_customer_id: string | null
  created_at: string
  updated_at: string
}

export interface BankInfo {
  bank_name: string
  branch_name: string
  account_type: 'ordinary' | 'current'
  account_number: string
  account_holder: string
}

export interface Project {
  id: string
  user_id: string
  client_name: string
  client_address: string | null
  project_name: string
  hourly_rate: number | null
  monthly_rate: number | null
  billing_type: BillingType
  tax_rate: number
  status: ProjectStatus
  created_at: string
  updated_at: string
}

export interface InvoiceItem {
  description: string
  quantity: number
  unit_price: number
  amount: number
}

export interface Invoice {
  id: string
  user_id: string
  project_id: string
  invoice_number: string
  billing_period: string | null
  items: InvoiceItem[]
  subtotal: number
  tax_amount: number
  total: number
  due_date: string | null
  status: InvoiceStatus
  pdf_url: string | null
  created_at: string
  updated_at: string
}

export interface Contract {
  id: string
  user_id: string
  project_id: string
  contract_type: string
  content: string | null
  status: ContractStatus
  pdf_url: string | null
  created_at: string
  updated_at: string
}
