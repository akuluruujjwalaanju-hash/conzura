export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'sales_manager' | 'sales_executive' | 'support_executive';
  department?: string;
  phone?: string;
  avatar_url?: string;
  status: 'active' | 'inactive';
  created_at: string;
}

export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  job_title?: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'won' | 'lost';
  priority: 'low' | 'medium' | 'high';
  score: number;
  notes?: string;
  assigned_to?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  industry?: string;
  employee_count?: string;
  annual_revenue?: string;
  status: 'active' | 'inactive';
  lifecycle_stage: 'subscriber' | 'lead' | 'customer' | 'advocate';
  notes?: string;
  created_by: string;
  created_at: string;
}

export interface Deal {
  id: string;
  customer_id?: string;
  lead_id?: string;
  owner_id: string;
  deal_name: string;
  amount?: number;
  expected_close_date?: string;
  stage: 'prospecting' | 'negotiation' | 'proposal' | 'closed_won' | 'closed_lost';
  probability: number;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  assigned_to?: string;
  created_by: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  due_date?: string;
  related_to?: string;
  related_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: string;
  customer_id?: string;
  assigned_to?: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  category?: string;
  resolution_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  related_to?: string;
  related_id?: string;
  created_at: string;
}

export interface DashboardStats {
  total_leads: number;
  total_customers: number;
  total_deals: number;
  pipeline_value: number;
  conversion_rate: number;
  open_tasks: number;
}
