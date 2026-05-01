"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/modules/supabase/server";
import type { Database } from "@/lib/types/database";

type InvoiceInsert = Database["public"]["Tables"]["invoices"]["Insert"];
type InvoiceItemInsert =
	Database["public"]["Tables"]["invoice_items"]["Insert"];

export async function createInvoice(formData: FormData) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return { error: "Unauthorized" };

	const clientId = formData.get("client_id") as string;
	const invoiceNumber = formData.get("invoice_number") as string;
	const issueDate = formData.get("issue_date") as string;
	const dueDate = formData.get("due_date") as string;
	const notes = formData.get("notes") as string;
	const taxRate = parseFloat(formData.get("tax_rate") as string) || 0;

	const itemsRaw = formData.get("items") as string;
	const items: { description: string; quantity: number; rate: number }[] =
		JSON.parse(itemsRaw || "[]");

	const subtotal = items.reduce(
		(sum, item) => sum + item.quantity * item.rate,
		0,
	);
	const taxAmount = (subtotal * taxRate) / 100;
	const total = subtotal + taxAmount;

	const invoicePayload: InvoiceInsert = {
		user_id: user.id,
		client_id: clientId || null,
		invoice_number: invoiceNumber,
		status: "draft",
		issue_date: issueDate,
		due_date: dueDate,
		subtotal,
		tax_rate: taxRate,
		tax_amount: taxAmount,
		total,
		notes: notes || null,
	};

	const { data: invoice, error } = await supabase
		.from("invoices")
		.insert(invoicePayload)
		.select()
		.single();

	if (error) return { error: error.message };

	// Insert line items
	if (items.length > 0) {
		const lineItems: InvoiceItemInsert[] = items.map((item) => ({
			invoice_id: invoice.id,
			description: item.description,
			quantity: item.quantity,
			rate: item.rate,
			amount: item.quantity * item.rate,
		}));

		await supabase.from("invoice_items").insert(lineItems);
	}

	// Update client totals
	if (clientId) {
		const { data: client } = await supabase
			.from("clients")
			.select("total_invoiced, invoice_count")
			.eq("id", clientId)
			.single();

		if (client) {
			await supabase
				.from("clients")
				.update({
					total_invoiced: (client.total_invoiced || 0) + total,
					invoice_count: (client.invoice_count || 0) + 1,
				})
				.eq("id", clientId);
		}
	}

	revalidatePath("/dashboard/invoices");
	redirect("/dashboard/invoices");
}

export async function updateInvoiceStatus(
	invoiceId: string,
	status: "draft" | "sent" | "paid" | "overdue",
) {
	const supabase = await createClient();
	const { error } = await supabase
		.from("invoices")
		.update({ status, updated_at: new Date().toISOString() })
		.eq("id", invoiceId);

	if (error) return { error: error.message };
	revalidatePath("/dashboard/invoices");
	return { success: true };
}

export async function deleteInvoice(invoiceId: string) {
	const supabase = await createClient();
	await supabase.from("invoice_items").delete().eq("invoice_id", invoiceId);
	const { error } = await supabase
		.from("invoices")
		.delete()
		.eq("id", invoiceId);
	if (error) return { error: error.message };
	revalidatePath("/dashboard/invoices");
	return { success: true };
}
