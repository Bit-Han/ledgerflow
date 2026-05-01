// "use client";
// // app/invoices/[id]/page.tsx
// // Single invoice view page – view details, mark as paid, download PDF, delete

// import { useEffect, useState } from "react";
// import { useRouter, useParams } from "next/navigation";
// import Link from "next/link";
// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";
// import InvoicePreview from "@/components/InvoicePreview";
// import { generateInvoicePDF } from "@/lib/pdf";
// import type { Invoice } from "@/lib/types/types";
// import { ArrowLeft, Download, CheckCircle2, Trash2, Send } from "lucide-react";

// const fmt = (n: number) =>
// 	new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
// 		n,
// 	);

// export default function InvoiceDetailPage() {
// 	const { id } = useParams<{ id: string }>();
// 	const router = useRouter();
// 	const [invoice, setInvoice] = useState<Invoice | null>(null);
// 	const [user, setUser] = useState<{ name?: string; email?: string } | null>(
// 		null,
// 	);
// 	const [loading, setLoading] = useState(true);
// 	const [busy, setBusy] = useState(false);

// 	useEffect(() => {
// 		setUser({ name: "Valued Customer", email: "hello@example.com" });
// 		setLoading(false);
// 	}, [id]);

// 	const markPaid = async () => {
// 		if (!invoice) return;
// 		setBusy(true);
// 		setInvoice({ ...invoice, status: "paid" });
// 		setBusy(false);
// 	};

// 	const deleteInvoice = async () => {
// 		if (!invoice || !confirm("Delete this invoice?")) return;
// 		router.push("/invoices");
// 	};

// 	const downloadPDF = async () => {
// 		if (!invoice) return;
// 		const bytes = await generateInvoicePDF(invoice);
// 		const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
// 		const url = URL.createObjectURL(blob);
// 		const a = document.createElement("a");
// 		a.href = url;
// 		a.download = `${invoice.invoice_number}.pdf`;
// 		a.click();
// 		URL.revokeObjectURL(url);
// 	};

// 	// Convert invoice to form data shape for preview
// 	const formData = invoice
// 		? {
// 				invoice_number: invoice.invoice_number,
// 				business_name: invoice.business_name,
// 				business_address: invoice.business_address || "",
// 				business_tax_id: invoice.business_tax_id || "",
// 				client_name: invoice.client_name,
// 				client_email: invoice.client_email || "",
// 				client_address: invoice.client_address || "",
// 				issue_date: invoice.issue_date,
// 				due_date: invoice.due_date || "",
// 				line_items: invoice.line_items,
// 				tax_rate: invoice.tax_rate,
// 				notes: invoice.notes || "",
// 			}
// 		: null;

// 	const statusBadge = (status: string) => {
// 		const cls: Record<string, string> = {
// 			paid: "badge badge-paid",
// 			draft: "badge badge-draft",
// 			sent: "badge badge-sent",
// 			overdue: "badge badge-overdue",
// 		};
// 		return <span className={cls[status] || "badge badge-draft"}>{status}</span>;
// 	};

// 	return (
// 		<div className="app-layout">
// 			<Sidebar />
// 			<div
// 				style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
// 			>
// 				<TopBar user={user} />
// 				<main style={{ flex: 1, padding: "32px", background: "var(--bg)" }}>
// 					{/* Back */}
// 					<Link
// 						href="/invoices"
// 						style={{
// 							display: "inline-flex",
// 							alignItems: "center",
// 							gap: 6,
// 							color: "var(--text-secondary)",
// 							fontSize: 13,
// 							textDecoration: "none",
// 							marginBottom: 20,
// 						}}
// 					>
// 						<ArrowLeft size={15} /> Back to Invoices
// 					</Link>

// 					{loading && (
// 						<div
// 							style={{
// 								textAlign: "center",
// 								padding: 80,
// 								color: "var(--text-muted)",
// 							}}
// 						>
// 							Loading invoice…
// 						</div>
// 					)}

// 					{!loading && !invoice && (
// 						<div style={{ textAlign: "center", padding: 80 }}>
// 							<p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
// 								Invoice not found.
// 							</p>
// 							<Link href="/invoices" className="btn btn-primary">
// 								Go back
// 							</Link>
// 						</div>
// 					)}

// 					{invoice && formData && (
// 						<>
// 							{/* Header */}
// 							<div className="page-header">
// 								<div>
// 									<div
// 										style={{ display: "flex", alignItems: "center", gap: 12 }}
// 									>
// 										<h1 className="page-title">#{invoice.invoice_number}</h1>
// 										{statusBadge(invoice.status)}
// 									</div>
// 									<p className="page-subtitle">
// 										{invoice.client_name} · {fmt(invoice.total)} · Issued{" "}
// 										{invoice.issue_date}
// 									</p>
// 								</div>
// 								<div style={{ display: "flex", gap: 10 }}>
// 									{invoice.status !== "paid" && (
// 										<button
// 											className="btn btn-secondary"
// 											disabled={busy}
// 											onClick={markPaid}
// 											style={{
// 												color: "var(--success)",
// 												borderColor: "var(--success)",
// 											}}
// 										>
// 											<CheckCircle2 size={15} /> Mark as Paid
// 										</button>
// 									)}
// 									<button className="btn btn-secondary" onClick={downloadPDF}>
// 										<Download size={15} /> Download PDF
// 									</button>
// 									<button className="btn btn-danger" onClick={deleteInvoice}>
// 										<Trash2 size={15} /> Delete
// 									</button>
// 								</div>
// 							</div>

// 							{/* Preview */}
// 							<div style={{ maxWidth: 680, margin: "0 auto" }}>
// 								<InvoicePreview data={formData} />
// 							</div>
// 						</>
// 					)}
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/modules/supabase/server";
import { ArrowLeft, Download, Send, Printer } from "lucide-react";
import { formatCurrency, formatDate, statusConfig } from "@/lib/utils";

interface Props {
	params: Promise<{ id: string }>;
}

export default async function InvoiceDetailPage({ params }: Props) {
	const { id } = await params;
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/auth/login");

	const { data: invoice } = await supabase
		.from("invoices")
		.select("*, clients(*)")
		.eq("id", id)
		.eq("user_id", user.id)
		.single();

	if (!invoice) notFound();

	const { data: items } = await supabase
		.from("invoice_items")
		.select("*")
		.eq("invoice_id", invoice.id);

	const { data: profile } = await supabase
		.from("profiles")
		.select("*")
		.eq("id", user.id)
		.single();

	const client = invoice.clients as any;
	const sc = statusConfig[invoice.status];

	return (
		<div className="p-8 max-w-3xl">
			{/* Breadcrumb */}
			<div className="flex items-center justify-between mb-8">
				<Link
					href="/dashboard/invoices"
					className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-navy transition-colors"
				>
					<ArrowLeft size={14} /> Back to Invoices
				</Link>
				<div className="flex items-center gap-2">
					<span className={sc?.className ?? "badge badge-draft"}>
						{sc?.label ?? invoice.status}
					</span>
					<button className="btn-secondary gap-2 text-xs">
						<Download size={13} />
						Download PDF
					</button>
					<button className="btn-secondary gap-2 text-xs">
						<Printer size={13} />
						Print
					</button>
					{invoice.status === "draft" && (
						<button className="btn-primary gap-2 text-xs">
							<Send size={13} />
							Send Invoice
						</button>
					)}
				</div>
			</div>

			{/* Invoice card */}
			<div className="bg-white rounded-2xl border border-slate-200 shadow-card-md p-8">
				{/* Header */}
				<div className="flex items-start justify-between mb-8">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
							<span className="text-white text-sm font-bold font-sora">L</span>
						</div>
						<div>
							<p className="font-sora font-bold text-navy">LedgerFlow</p>
							{profile?.company_name && (
								<p className="text-xs text-slate-400">{profile.company_name}</p>
							)}
							{profile?.address && (
								<p className="text-xs text-slate-400">{profile.address}</p>
							)}
						</div>
					</div>
					<div className="text-right">
						<p className="font-sora font-extrabold text-navy text-2xl tracking-wide">
							INVOICE
						</p>
						<p className="text-sm text-slate-400">{invoice.invoice_number}</p>
					</div>
				</div>

				{/* Billed to + details */}
				<div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-slate-100">
					<div>
						<p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
							Billed To
						</p>
						{client ? (
							<>
								<p className="font-bold text-navy">
									{client.company || client.name}
								</p>
								{client.address && (
									<p className="text-sm text-slate-500 mt-0.5">
										{client.address}
									</p>
								)}
								<p className="text-sm text-slate-500">{client.email}</p>
							</>
						) : (
							<p className="text-slate-400 text-sm italic">
								No client attached
							</p>
						)}
					</div>
					<div className="text-right">
						<p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
							Details
						</p>
						<p className="text-sm text-slate-600">
							Issue Date:{" "}
							<span className="font-semibold text-navy">
								{formatDate(invoice.issue_date)}
							</span>
						</p>
						<p className="text-sm text-slate-600">
							Due Date:{" "}
							<span className="font-semibold text-navy">
								{formatDate(invoice.due_date)}
							</span>
						</p>
					</div>
				</div>

				{/* Line Items */}
				<table className="w-full data-table mb-6">
					<thead>
						<tr>
							<th>Item</th>
							<th className="text-right">Qty</th>
							<th className="text-right">Rate</th>
							<th className="text-right">Total</th>
						</tr>
					</thead>
					<tbody>
						{(items ?? []).map((item) => (
							<tr key={item.id}>
								<td className="text-sm text-slate-700">{item.description}</td>
								<td className="text-right text-sm text-slate-500">
									{item.quantity}
								</td>
								<td className="text-right text-sm text-slate-500">
									{formatCurrency(item.rate)}
								</td>
								<td className="text-right font-semibold text-navy text-sm">
									{formatCurrency(item.amount)}
								</td>
							</tr>
						))}
						{(!items || items.length === 0) && (
							<tr>
								<td
									colSpan={4}
									className="text-center py-6 text-slate-400 text-sm italic"
								>
									No line items
								</td>
							</tr>
						)}
					</tbody>
				</table>

				{/* Totals */}
				<div className="flex justify-end">
					<div className="w-64 space-y-2">
						<div className="flex justify-between text-sm">
							<span className="text-slate-500">Subtotal</span>
							<span className="font-semibold text-navy">
								{formatCurrency(invoice.subtotal)}
							</span>
						</div>
						<div className="flex justify-between text-sm">
							<span className="text-slate-500">Tax ({invoice.tax_rate}%)</span>
							<span className="font-semibold text-navy">
								{formatCurrency(invoice.tax_amount)}
							</span>
						</div>
						<div className="flex justify-between text-base font-bold pt-3 border-t border-slate-200">
							<span className="text-navy">Amount Due</span>
							<span className="text-navy">{formatCurrency(invoice.total)}</span>
						</div>
					</div>
				</div>

				{/* Notes */}
				{invoice.notes && (
					<div className="mt-8 pt-6 border-t border-slate-100">
						<p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
							Notes & Terms
						</p>
						<p className="text-sm text-slate-500 leading-relaxed">
							{invoice.notes}
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
