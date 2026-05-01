// lib/types.ts

export interface LineItem {
	id: string;
	description: string;
	qty: number;
	rate: number;
	amount: number;
}

export interface Invoice {
	id: string;
	user_id: string;
	invoice_number: string;
	client_id?: string;
	client_name: string;
	client_email?: string;
	client_address?: string;
	business_name: string;
	business_address?: string;
	business_tax_id?: string;
	issue_date: string;
	due_date?: string;
	line_items: LineItem[];
	subtotal: number;
	tax_rate: number;
	tax_amount: number;
	total: number;
	notes?: string;
	status: "draft" | "sent" | "paid" | "overdue";
	created_at: string;
	updated_at: string;
}

export interface Client {
	id: string;
	user_id: string;
	name: string;
	email?: string;
	company?: string;
	address?: string;
	created_at: string;
}

export interface Profile {
	id: string;
	business_name?: string;
	business_address?: string;
	business_tax_id?: string;
}

export interface InvoiceFormData {
	invoice_number: string;
	business_name: string;
	business_address: string;
	business_tax_id: string;
	client_name: string;
	client_email: string;
	client_address: string;
	issue_date: string;
	due_date: string;
	line_items: LineItem[];
	tax_rate: number;
	notes: string;
}
