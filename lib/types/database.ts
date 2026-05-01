export type Json =
	| string
	| number
	| boolean
	| null
	| { [key: string]: Json | undefined }
	| Json[];

export type Database = {
	public: {
		Tables: {
			profiles: {
				Row: {
					id: string;
					full_name: string | null;
					company_name: string | null;
					tax_id: string | null;
					address: string | null;
					avatar_url: string | null;
					plan: "free" | "pro" | "enterprise";
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id: string;
					full_name?: string | null;
					company_name?: string | null;
					tax_id?: string | null;
					address?: string | null;
					avatar_url?: string | null;
					plan?: "free" | "pro" | "enterprise";
					created_at?: string;
					updated_at?: string;
				};
				Update: {
					id?: string;
					full_name?: string | null;
					company_name?: string | null;
					tax_id?: string | null;
					address?: string | null;
					avatar_url?: string | null;
					plan?: "free" | "pro" | "enterprise";
					updated_at?: string;
				};
			};
			clients: {
				Row: {
					id: string;
					user_id: string;
					name: string;
					email: string;
					company: string | null;
					address: string | null;
					phone: string | null;
					status: "active" | "vip" | "pending" | "archived";
					total_invoiced: number;
					invoice_count: number;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id?: string;
					user_id: string;
					name: string;
					email: string;
					company?: string | null;
					address?: string | null;
					phone?: string | null;
					status?: "active" | "vip" | "pending" | "archived";
					total_invoiced?: number;
					invoice_count?: number;
					created_at?: string;
					updated_at?: string;
				};
				Update: {
					name?: string;
					email?: string;
					company?: string | null;
					address?: string | null;
					phone?: string | null;
					status?: "active" | "vip" | "pending" | "archived";
					total_invoiced?: number;
					invoice_count?: number;
					updated_at?: string;
				};
			};
			invoices: {
				Row: {
					id: string;
					user_id: string;
					client_id: string | null;
					invoice_number: string;
					status: "draft" | "sent" | "paid" | "overdue";
					issue_date: string;
					due_date: string;
					subtotal: number;
					tax_rate: number;
					tax_amount: number;
					total: number;
					notes: string | null;
					created_at: string;
					updated_at: string;
				};
				Insert: {
					id?: string;
					user_id: string;
					client_id?: string | null;
					invoice_number: string;
					status?: "draft" | "sent" | "paid" | "overdue";
					issue_date: string;
					due_date: string;
					subtotal?: number;
					tax_rate?: number;
					tax_amount?: number;
					total?: number;
					notes?: string | null;
					created_at?: string;
					updated_at?: string;
				};
				Update: {
					client_id?: string | null;
					invoice_number?: string;
					status?: "draft" | "sent" | "paid" | "overdue";
					issue_date?: string;
					due_date?: string;
					subtotal?: number;
					tax_rate?: number;
					tax_amount?: number;
					total?: number;
					notes?: string | null;
					updated_at?: string;
				};
			};
			invoice_items: {
				Row: {
					id: string;
					invoice_id: string;
					description: string;
					quantity: number;
					rate: number;
					amount: number;
					created_at: string;
				};
				Insert: {
					id?: string;
					invoice_id: string;
					description: string;
					quantity: number;
					rate: number;
					amount: number;
					created_at?: string;
				};
				Update: {
					description?: string;
					quantity?: number;
					rate?: number;
					amount?: number;
				};
			};
		};
	};
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Client = Database["public"]["Tables"]["clients"]["Row"];
export type Invoice = Database["public"]["Tables"]["invoices"]["Row"];
export type InvoiceItem = Database["public"]["Tables"]["invoice_items"]["Row"];

export type InvoiceWithClient = Invoice & {
	clients: Pick<Client, "name" | "company" | "email"> | null;
};

export type ClientWithInvoices = Client & {
	invoices?: Invoice[];
};
