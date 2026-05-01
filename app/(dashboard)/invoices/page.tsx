// "use client";
// // app/invoices/page.tsx
// // Invoice History page (matches invoice-area.png when no invoices, and image 5 with invoices)

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";
// import type { Invoice } from "@/lib/types";
// import { generateInvoicePDF } from "@/lib/pdf";
// import {
// 	Plus,
// 	Filter,
// 	Download,
// 	Eye,
// 	FileDown,
// 	Send,
// 	FileText,
// 	CheckCircle2,
// 	Trash2,
// } from "lucide-react";

// const fmt = (n: number) =>
// 	new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
// 		n,
// 	);

// const initials = (name: string) =>
// 	name
// 		.split(" ")
// 		.map((n) => n[0])
// 		.join("")
// 		.slice(0, 2)
// 		.toUpperCase();

// const avatarColor = (name: string) => {
// 	const colors = [
// 		"#0f2d5e",
// 		"#2563eb",
// 		"#7c3aed",
// 		"#0891b2",
// 		"#059669",
// 		"#dc2626",
// 		"#d97706",
// 	];
// 	return colors[name.charCodeAt(0) % colors.length];
// };

// const statusBadge = (status: string) => {
// 	const cls: Record<string, string> = {
// 		paid: "badge badge-paid",
// 		draft: "badge badge-draft",
// 		sent: "badge badge-sent",
// 		overdue: "badge badge-overdue",
// 	};
// 	return <span className={cls[status] || "badge badge-draft"}>{status}</span>;
// };

// export default function InvoicesPage() {
// 	const [invoices, setInvoices] = useState<Invoice[]>([]);
// 	const [loading, setLoading] = useState(true);
// 	const [user, setUser] = useState<{ name?: string; email?: string } | null>(
// 		null,
// 	);

// 	useEffect(() => {
// 		setUser({ name: "Valued Customer", email: "hello@example.com" });
// 		load();
// 	}, []);

// 	const load = async () => {
// 		setInvoices([]);
// 		setLoading(false);
// 	};

// 	const markPaid = async (id: string) => {
// 		setInvoices((prev) =>
// 			prev.map((i) => (i.id === id ? { ...i, status: "paid" } : i)),
// 		);
// 	};

// 	const deleteInvoice = async (id: string) => {
// 		if (!confirm("Delete this invoice?")) return;
// 		setInvoices((prev) => prev.filter((i) => i.id !== id));
// 	};

// 	const downloadPDF = async (inv: Invoice) => {
// 		const bytes = await generateInvoicePDF(inv);
// 		const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
// 		const url = URL.createObjectURL(blob);
// 		const a = document.createElement("a");
// 		a.href = url;
// 		a.download = `${inv.invoice_number}.pdf`;
// 		a.click();
// 		URL.revokeObjectURL(url);
// 	};

// 	const totalOutstanding = invoices
// 		.filter((i) => i.status !== "paid")
// 		.reduce((s, i) => s + i.total, 0);
// 	const totalPaid = invoices
// 		.filter((i) => i.status === "paid")
// 		.reduce((s, i) => s + i.total, 0);
// 	const overdueCount = invoices.filter((i) => i.status === "overdue").length;
// 	const draftsCount = invoices.filter((i) => i.status === "draft").length;

// 	// ─── Empty state (invoice-area.png): shown when no invoices ───────────────
// 	const EmptyState = () => (
// 		<div className="flex-1 flex flex-col items-center justify-center text-center py-20 px-10">
// 			<div className="w-20 h-20 bg-[#eff6ff] rounded-full flex items-center justify-center mb-6">
// 				<FileText size={36} color="var(--accent)" />
// 			</div>
// 			<h2 className="text-[22px] font-bold mb-2.5">
// 				No invoices yet
// 			</h2>
// 			<p className="text-(--text-secondary) text-sm max-w-85 leading-[1.7] mb-7">
// 				Create your first invoice to start tracking payments and managing your
// 				billing.
// 			</p>
// 			<Link
// 				href="/invoices/new"
// 				className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-150 border-0 bg-(--navy) text-white py-3 px-6 text-[15px]"
// 			>
// 				<Plus size={18} /> Create New Invoice
// 			</Link>
// 		</div>
// 	);

// 	return (
// 		<div className="grid grid-cols-[220px_1fr] min-h-screen">
// 			<Sidebar />
// 			<div className="flex flex-col min-h-screen">
// 				<TopBar user={user} />
// 				<main className="flex-1 p-8 bg-(--bg)">
// 					{/* Page header */}
// 					<div className="flex items-start justify-between mb-7">
// 						<div>
// 							<h1 className="text-[28px] font-extrabold text-(--text-primary)">
// 								Invoice History
// 							</h1>
// 							<p className="text-sm text-(--text-secondary) mt-0.75">
// 								Manage and track your business transactions
// 							</p>
// 						</div>
// 						<div style={{ display: "flex", gap: 10 }}>
// 							<button className="btn btn-secondary">
// 								<Filter size={15} /> Filters
// 							</button>
// 							<button
// 								className="btn btn-secondary"
// 								onClick={async () => {
// 									// export as CSV
// 									const csv = [
// 										"Invoice ID,Client,Date,Amount,Status",
// 										...invoices.map(
// 											(i) =>
// 												`${i.invoice_number},${i.client_name},${i.issue_date},${i.total},${i.status}`,
// 										),
// 									].join("\n");
// 									const blob = new Blob([csv], { type: "text/csv" });
// 									const url = URL.createObjectURL(blob);
// 									const a = document.createElement("a");
// 									a.href = url;
// 									a.download = "invoices.csv";
// 									a.click();
// 								}}
// 							>
// 								<Download size={15} /> Export All
// 							</button>
// 						</div>
// 					</div>

// 					{/* Stat cards */}
// 					{invoices.length > 0 && (
// 						<div
// 							style={{
// 								display: "grid",
// 								gridTemplateColumns: "repeat(4, 1fr)",
// 								gap: 16,
// 								marginBottom: 24,
// 							}}
// 						>
// 							{[
// 								{
// 									label: "Total Outstanding",
// 									value: fmt(totalOutstanding),
// 									sub: "+12% from last month",
// 									subColor: "var(--success)",
// 									icon: "↑",
// 								},
// 								{
// 									label: "Total Paid",
// 									value: fmt(totalPaid),
// 									sub: "94% recovery rate",
// 									subColor: "var(--success)",
// 									icon: "✓",
// 								},
// 								{
// 									label: "Overdue Count",
// 									value: overdueCount,
// 									sub: "Requires action",
// 									subColor: "var(--danger)",
// 									icon: "!",
// 								},
// 								{
// 									label: "Drafts",
// 									value: String(draftsCount).padStart(2, "0"),
// 									sub: "In progress",
// 									subColor: "var(--text-muted)",
// 									icon: "→",
// 								},
// 							].map(({ label, value, sub, subColor, icon }) => (
// 								<div key={label} className="stat-card">
// 									<div
// 										style={{
// 											fontSize: 12,
// 											color: "var(--text-secondary)",
// 											marginBottom: 6,
// 										}}
// 									>
// 										{label}
// 									</div>
// 									<div
// 										style={{
// 											fontFamily: "var(--font-display)",
// 											fontSize: 24,
// 											fontWeight: 800,
// 											color:
// 												label === "Overdue Count"
// 													? "var(--danger)"
// 													: "var(--text-primary)",
// 											marginBottom: 6,
// 										}}
// 									>
// 										{value}
// 									</div>
// 									<div style={{ fontSize: 11, color: subColor }}>
// 										{icon} {sub}
// 									</div>
// 								</div>
// 							))}
// 						</div>
// 					)}

// 					{/* Table or empty state */}
// 					<div className="card" style={{ padding: 0, overflow: "hidden" }}>
// 						{loading ? (
// 							<div
// 								style={{
// 									padding: 48,
// 									textAlign: "center",
// 									color: "var(--text-muted)",
// 								}}
// 							>
// 								Loading…
// 							</div>
// 						) : invoices.length === 0 ? (
// 							<EmptyState />
// 						) : (
// 							<>
// 								<table className="data-table">
// 									<thead>
// 										<tr>
// 											<th>Invoice ID</th>
// 											<th>Client</th>
// 											<th>Date</th>
// 											<th>Amount</th>
// 											<th>Status</th>
// 											<th>Actions</th>
// 										</tr>
// 									</thead>
// 									<tbody>
// 										{invoices.map((inv) => (
// 											<tr key={inv.id}>
// 												<td>
// 													<Link
// 														href={`/invoices/${inv.id}`}
// 														style={{
// 															color: "var(--accent)",
// 															fontWeight: 600,
// 															textDecoration: "none",
// 															fontSize: 13,
// 														}}
// 													>
// 														#{inv.invoice_number}
// 													</Link>
// 												</td>
// 												<td>
// 													<div
// 														style={{
// 															display: "flex",
// 															alignItems: "center",
// 															gap: 10,
// 														}}
// 													>
// 														<div
// 															className="avatar"
// 															style={{
// 																background: avatarColor(inv.client_name),
// 																width: 32,
// 																height: 32,
// 																fontSize: 11,
// 															}}
// 														>
// 															{initials(inv.client_name)}
// 														</div>
// 														<span style={{ fontSize: 13, fontWeight: 500 }}>
// 															{inv.client_name}
// 														</span>
// 													</div>
// 												</td>
// 												<td
// 													style={{
// 														color: "var(--text-secondary)",
// 														fontSize: 13,
// 													}}
// 												>
// 													{inv.issue_date}
// 												</td>
// 												<td style={{ fontWeight: 600, fontSize: 14 }}>
// 													{fmt(inv.total)}
// 												</td>
// 												<td>{statusBadge(inv.status)}</td>
// 												<td>
// 													<div style={{ display: "flex", gap: 4 }}>
// 														<Link href={`/invoices/${inv.id}`} title="View">
// 															<button
// 																className="btn btn-secondary btn-sm"
// 																style={{ padding: "5px 8px" }}
// 															>
// 																<Eye size={13} />
// 															</button>
// 														</Link>
// 														<button
// 															className="btn btn-secondary btn-sm"
// 															style={{ padding: "5px 8px" }}
// 															onClick={() => downloadPDF(inv)}
// 															title="Download PDF"
// 														>
// 															<FileDown size={13} />
// 														</button>
// 														{inv.status !== "paid" && (
// 															<button
// 																className="btn btn-secondary btn-sm"
// 																style={{
// 																	padding: "5px 8px",
// 																	color: "var(--success)",
// 																}}
// 																onClick={() => markPaid(inv.id)}
// 																title="Mark as Paid"
// 															>
// 																<CheckCircle2 size={13} />
// 															</button>
// 														)}
// 														<button
// 															className="btn btn-danger btn-sm"
// 															style={{ padding: "5px 8px" }}
// 															onClick={() => deleteInvoice(inv.id)}
// 															title="Delete"
// 														>
// 															<Trash2 size={13} />
// 														</button>
// 													</div>
// 												</td>
// 											</tr>
// 										))}
// 									</tbody>
// 								</table>
// 								<div
// 									style={{
// 										padding: "14px 20px",
// 										borderTop: "1px solid var(--border)",
// 										fontSize: 13,
// 										color: "var(--text-secondary)",
// 									}}
// 								>
// 									Showing 1–{invoices.length} of {invoices.length} invoices
// 								</div>
// 							</>
// 						)}
// 					</div>
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

// import { redirect } from "next/navigation";
// import Link from "next/link";
// import  {createClient}  from "@/lib/supabaseServer";
// import { Filter, Download, Eye, Printer, Send, Plus } from "lucide-react";
// import { formatCurrency, formatDate, statusConfig } from "@/lib/utils";

// export default async function InvoicesPage() {
// 	const supabase = await createClient();
// 	const {
// 		data: { user },
// 	} = await supabase.auth.getUser();
// 	if (!user) redirect("/auth/login");

// 	const { data: invoices } = await supabase
// 		.from("invoices")
// 		.select("*, clients(name, company)")
// 		.eq("user_id", user.id)
// 		.order("created_at", { ascending: false });

// 	const all = invoices ?? [];

// 	const totalOutstanding = all
// 		.filter((i) => i.status === "sent" || i.status === "overdue")
// 		.reduce((s, i) => s + i.total, 0);

// 	const totalPaid = all
// 		.filter((i) => i.status === "paid")
// 		.reduce((s, i) => s + i.total, 0);

// 	const overdueCount = all.filter((i) => i.status === "overdue").length;
// 	const draftsCount = all.filter((i) => i.status === "draft").length;

// 	return (
// 		<div className="p-8 max-w-275">
// 			{/* Header */}
// 			<div className="flex items-start justify-between mb-8">
// 				<div>
// 					<h1 className="font-sora text-2xl font-bold text-navy mb-1">
// 						Invoice History
// 					</h1>
// 					<p className="text-slate-500 text-sm">
// 						Manage and track your business transactions
// 					</p>
// 				</div>
// 				<div className="flex items-center gap-2">
// 					<button className="btn-secondary gap-2">
// 						<Filter size={14} />
// 						Filters
// 					</button>
// 					<button className="btn-secondary gap-2">
// 						<Download size={14} />
// 						Export All
// 					</button>
// 				</div>
// 			</div>

// 			{/* Stats row */}
// 			<div className="grid grid-cols-4 gap-4 mb-8">
// 				<div className="stat-card shadow-card">
// 					<p className="text-xs text-slate-500 mb-1">Total Outstanding</p>
// 					<p className="font-sora text-xl font-bold text-navy">
// 						{formatCurrency(totalOutstanding)}
// 					</p>
// 					<p className="text-xs text-emerald-600 font-semibold mt-1">
// 						↑ +12% from last month
// 					</p>
// 				</div>
// 				<div className="stat-card shadow-card">
// 					<p className="text-xs text-slate-500 mb-1">Total Paid</p>
// 					<p className="font-sora text-xl font-bold text-navy">
// 						{formatCurrency(totalPaid)}
// 					</p>
// 					<p className="text-xs text-slate-400 mt-1">⊙ 94% recovery rate</p>
// 				</div>
// 				<div className="stat-card shadow-card">
// 					<p className="text-xs text-slate-500 mb-1">Overdue Count</p>
// 					<p className="font-sora text-xl font-bold text-red-600">
// 						{overdueCount}
// 					</p>
// 					<p className="text-xs text-red-500 font-semibold mt-1">
// 						! Requires action
// 					</p>
// 				</div>
// 				<div className="stat-card shadow-card">
// 					<p className="text-xs text-slate-500 mb-1">Drafts</p>
// 					<p className="font-sora text-xl font-bold text-slate-400">
// 						{String(draftsCount).padStart(2, "0")}
// 					</p>
// 					<p className="text-xs text-slate-400 mt-1">⇌ In progress</p>
// 				</div>
// 			</div>

// 			{/* Table */}
// 			<div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
// 				{all.length === 0 ? (
// 					<div className="text-center py-20">
// 						<div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
// 							<Plus size={22} className="text-slate-400" />
// 						</div>
// 						<h3 className="font-sora font-semibold text-navy mb-1">
// 							No invoices yet
// 						</h3>
// 						<p className="text-slate-400 text-sm mb-6">
// 							Create your first invoice to start tracking payments
// 						</p>
// 						<Link
// 							href="/dashboard/invoices/new"
// 							className="btn-primary mx-auto"
// 						>
// 							<Plus size={15} />
// 							Create Invoice
// 						</Link>
// 					</div>
// 				) : (
// 					<table className="w-full data-table">
// 						<thead>
// 							<tr>
// 								<th>Invoice ID</th>
// 								<th>Client</th>
// 								<th>Date</th>
// 								<th>Amount</th>
// 								<th>Status</th>
// 								<th className="text-right pr-6">Actions</th>
// 							</tr>
// 						</thead>
// 						<tbody>
// 							{all.map((invoice) => {
// 								const config = statusConfig[invoice.status];
// 								const client = invoice.clients as any;
// 								const clientName = client?.company || client?.name || "Unknown";
// 								const initials = clientName
// 									.split(" ")
// 									.map((w: string) => w[0])
// 									.join("")
// 									.slice(0, 2)
// 									.toUpperCase();

// 								const avatarColors: Record<string, string> = {
// 									paid: "bg-emerald-100 text-emerald-700",
// 									sent: "bg-blue-100 text-blue-700",
// 									overdue: "bg-red-100 text-red-700",
// 									draft: "bg-slate-100 text-slate-600",
// 								};

// 								return (
// 									<tr key={invoice.id}>
// 										<td>
// 											<Link
// 												href={`/dashboard/invoices/${invoice.id}`}
// 												className="font-bold text-blue-600 hover:underline text-sm"
// 											>
// 												#{invoice.invoice_number}
// 											</Link>
// 										</td>
// 										<td>
// 											<div className="flex items-center gap-2.5">
// 												<div
// 													className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColors[invoice.status] ?? "bg-slate-100 text-slate-600"}`}
// 												>
// 													{initials}
// 												</div>
// 												<span className="text-sm text-slate-700 font-medium">
// 													{clientName}
// 												</span>
// 											</div>
// 										</td>
// 										<td className="text-sm text-slate-500">
// 											{formatDate(invoice.issue_date)}
// 										</td>
// 										<td className="font-semibold text-navy text-sm">
// 											{formatCurrency(invoice.total)}
// 										</td>
// 										<td>
// 											<span
// 												className={config?.className ?? "badge badge-draft"}
// 											>
// 												{config?.label ?? invoice.status}
// 											</span>
// 										</td>
// 										<td>
// 											<div className="flex items-center gap-2 justify-end pr-2">
// 												<Link
// 													href={`/dashboard/invoices/${invoice.id}`}
// 													className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-navy hover:bg-slate-100 transition-colors"
// 													title="View"
// 												>
// 													<Eye size={14} />
// 												</Link>
// 												<button
// 													className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-navy hover:bg-slate-100 transition-colors"
// 													title="Print"
// 												>
// 													<Printer size={14} />
// 												</button>
// 												<button
// 													className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-navy hover:bg-slate-100 transition-colors"
// 													title="Send"
// 												>
// 													<Send size={14} />
// 												</button>
// 											</div>
// 										</td>
// 									</tr>
// 								);
// 							})}
// 						</tbody>
// 					</table>
// 				)}

// 				{/* Pagination footer */}
// 				{all.length > 0 && (
// 					<div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
// 						<p className="text-xs text-slate-500">
// 							Showing{" "}
// 							<span className="font-semibold">1–{Math.min(all.length, 5)}</span>{" "}
// 							of <span className="font-semibold">{all.length}</span> invoices
// 						</p>
// 						<div className="flex items-center gap-1">
// 							<button className="w-7 h-7 rounded-md text-slate-400 hover:bg-slate-100 flex items-center justify-center text-xs transition-colors">
// 								‹
// 							</button>
// 							<button className="w-7 h-7 rounded-md bg-navy text-white flex items-center justify-center text-xs font-semibold">
// 								1
// 							</button>
// 							<button className="w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs transition-colors">
// 								2
// 							</button>
// 							<button className="w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs transition-colors">
// 								›
// 							</button>
// 						</div>
// 					</div>
// 				)}
// 			</div>
// 		</div>
// 	);
// }

"use client"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/modules/supabase/client";
import { Filter, Download, Eye, Printer, Send, Plus, Loader2, ChevronDown, Trash2 } from "lucide-react";
import { formatCurrency, formatDate, statusConfig } from "@/lib/utils";





// ✅ Move supabase outside component so it's not recreated on every render
const supabase = createClient();

interface LineItem {
	id: string;
	description: string;
	quantity: number;
	rate: number;
}

export default function NewInvoicePage() {
	const router = useRouter();

	const [clients, setClients] = useState<Client[]>([]);
	const [profile, setProfile] = useState<Profile | null>(null);
	const [loading, setLoading] = useState(true); // ✅ true from the start
	const [saving, setSaving] = useState(false);

	const today = new Date().toISOString().split("T")[0];
	const due = new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0];

	const [selectedClientId, setSelectedClientId] = useState("");
	const [invoiceNumber, setInvoiceNumber] = useState("");
	const [issueDate, setIssueDate] = useState(today);
	const [dueDate, setDueDate] = useState(due);
	const [taxRate, setTaxRate] = useState(0);
	const [notes, setNotes] = useState(
		"Payment is due within 15 days. Thank you for your business!",
	);
	const [items, setItems] = useState<LineItem[]>([
		{ id: "1", description: "", quantity: 1, rate: 0 },
	]);

	useEffect(() => {
		async function load() {
			const {
				data: { user },
			} = await supabase.auth.getUser();

			if (!user) {
				router.push("/auth/login");
				return;
			}

			const [
				{ data: profileData },
				{ data: clientsData },
				{ data: invoicesCount },
			] = await Promise.all([
				supabase.from("profiles").select("*").eq("id", user.id).single(),
				supabase
					.from("clients")
					.select("*")
					.eq("user_id", user.id)
					.order("name"),
				supabase.from("invoices").select("id").eq("user_id", user.id),
			]);

			setProfile(profileData);
			setClients(clientsData ?? []);

			const count = invoicesCount?.length ?? 0;
			setInvoiceNumber(
				`INV-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`,
			);

			setLoading(false); // ✅ only set false after all data is ready
		}

		load();
	}, []); // ✅ safe because supabase is now a stable module-level reference

	const selectedClient = clients.find((c) => c.id === selectedClientId) ?? null;

	function addItem() {
		setItems([
			...items,
			{ id: Date.now().toString(), description: "", quantity: 1, rate: 0 },
		]);
	}

	function removeItem(id: string) {
		if (items.length === 1) return;
		setItems(items.filter((i) => i.id !== id));
	}

	function updateItem(
		id: string,
		field: keyof LineItem,
		value: string | number,
	) {
		setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
	}

	const subtotal = items.reduce((sum, i) => sum + i.quantity * i.rate, 0);
	const taxAmount = (subtotal * taxRate) / 100;
	const total = subtotal + taxAmount;

	async function handleSave(status: "draft" | "sent") {
		setSaving(true);

		const {
			data: { user },
		} = await supabase.auth.getUser();

		// ✅ Reset saving and redirect if no user
		if (!user) {
			setSaving(false);
			router.push("/auth/login");
			return;
		}

		const { data: invoice, error } = await supabase
			.from("invoices")
			.insert({
				user_id: user.id,
				client_id: selectedClientId || null,
				invoice_number: invoiceNumber,
				status,
				issue_date: issueDate,
				due_date: dueDate,
				subtotal,
				tax_rate: taxRate,
				tax_amount: taxAmount,
				total,
				notes,
			})
			.select()
			.single();

		if (error) {
			setSaving(false);
			alert(error.message);
			return;
		}

		if (items.some((i) => i.description)) {
			await supabase.from("invoice_items").insert(
				items
					.filter((i) => i.description)
					.map((i) => ({
						invoice_id: invoice.id,
						description: i.description,
						quantity: i.quantity,
						rate: i.rate,
						amount: i.quantity * i.rate,
					})),
			);
		}

		router.push("/dashboard/invoices");
	}

	if (loading) {
		return (
			<div className="flex items-center justify-center h-64">
				<Loader2 size={24} className="animate-spin text-slate-400" />
			</div>
		);
	}

	return (
		<div className="flex h-full">
			{/* ── Left: Form ── */}
			<div className="flex-1 overflow-y-auto p-8 border-r border-slate-200">
				<div className="max-w-xl">
					<h1 className="font-sora text-2xl font-bold text-navy mb-1">
						New Invoice
					</h1>
					<p className="text-slate-500 text-sm mb-8">
						Draft your next payment request with precision.
					</p>

					{/* Business Details + Invoice Meta */}
					<div className="grid grid-cols-2 gap-4 mb-6">
						<div className="bg-white rounded-xl border border-slate-200 p-4">
							<div className="flex items-center justify-between mb-3">
								<p className="text-xs font-bold uppercase tracking-wider text-slate-500">
									Business Details
								</p>
								<button className="text-xs text-blue-600 font-semibold hover:underline">
									Edit Default
								</button>
							</div>
							<div className="space-y-3">
								<div>
									<label className="form-label">Company Name</label>
									<input
										type="text"
										className="form-input"
										defaultValue={profile?.company_name ?? ""}
										placeholder="Your Company"
									/>
								</div>
								<div>
									<label className="form-label">Tax ID / VAT</label>
									<input
										type="text"
										className="form-input"
										defaultValue={profile?.tax_id ?? ""}
										placeholder="Optional"
									/>
								</div>
							</div>
						</div>

						{/* Invoice Meta */}
						<div className="bg-white rounded-xl border border-slate-200 p-4">
							<p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
								Invoice Meta
							</p>
							<div className="space-y-3">
								<div className="grid grid-cols-2 gap-2">
									<div>
										<label className="form-label">Invoice #</label>
										<input
											type="text"
											className="form-input"
											value={invoiceNumber}
											onChange={(e) => setInvoiceNumber(e.target.value)}
										/>
									</div>
									<div>
										<label className="form-label">Issue Date</label>
										<input
											type="date"
											className="form-input"
											value={issueDate}
											onChange={(e) => setIssueDate(e.target.value)}
										/>
									</div>
								</div>
								<div>
									<label className="form-label">Client Selection</label>
									<div className="relative">
										<select
											className="form-input appearance-none pr-8"
											value={selectedClientId}
											onChange={(e) => setSelectedClientId(e.target.value)}
										>
											<option value="">Select a client...</option>
											{clients.map((c) => (
												<option key={c.id} value={c.id}>
													{c.company || c.name}
												</option>
											))}
										</select>
										<ChevronDown
											size={14}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
										/>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Line Items */}
					<div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
						<p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
							Line Items
						</p>
						<div className="grid grid-cols-[1fr_60px_90px_100px_32px] gap-2 mb-2">
							{["Description", "Qty", "Rate", "Amount", ""].map((h) => (
								<p
									key={h}
									className="text-[10px] font-semibold uppercase tracking-wider text-slate-400"
								>
									{h}
								</p>
							))}
						</div>

						<div className="space-y-2">
							{items.map((item) => (
								<div
									key={item.id}
									className="grid grid-cols-[1fr_60px_90px_100px_32px] gap-2 items-center"
								>
									<input
										type="text"
										className="form-input text-xs"
										placeholder="Description..."
										value={item.description}
										onChange={(e) =>
											updateItem(item.id, "description", e.target.value)
										}
									/>
									<input
										type="number"
										className="form-input text-xs"
										min="1"
										value={item.quantity}
										onChange={(e) =>
											updateItem(
												item.id,
												"quantity",
												parseFloat(e.target.value) || 0,
											)
										}
									/>
									<div className="relative">
										<span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
											$
										</span>
										<input
											type="number"
											className="form-input text-xs pl-5"
											placeholder="0.00"
											value={item.rate || ""}
											onChange={(e) =>
												updateItem(
													item.id,
													"rate",
													parseFloat(e.target.value) || 0,
												)
											}
										/>
									</div>
									<p className="text-sm font-semibold text-blue-600 pl-1">
										{formatCurrency(item.quantity * item.rate)}
									</p>
									<button
										onClick={() => removeItem(item.id)}
										disabled={items.length === 1}
										className="w-7 h-7 flex items-center justify-center rounded-md text-slate-300 hover:text-red-400 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
									>
										<Trash2 size={13} />
									</button>
								</div>
							))}
						</div>

						<button
							onClick={addItem}
							className="flex items-center gap-1.5 mt-4 text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
						>
							<Plus size={15} />
							Add New Line Item
						</button>
					</div>

					{/* Notes & Terms */}
					<div className="bg-white rounded-xl border border-slate-200 p-4">
						<p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
							Notes & Terms
						</p>
						<textarea
							className="form-input resize-none"
							rows={3}
							value={notes}
							onChange={(e) => setNotes(e.target.value)}
							placeholder="Payment terms, thank you note..."
						/>
						<div className="flex items-center gap-3 mt-3">
							<label className="form-label !mb-0 whitespace-nowrap">
								Tax Rate (%)
							</label>
							<input
								type="number"
								className="form-input max-w-[80px]" // ✅ fixed
								min="0"
								max="100"
								value={taxRate}
								onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* ── Right: Live Preview ── */}
			<div className="w-[440px] shrink-0 flex flex-col bg-slate-50">
				{" "}
				{/* ✅ fixed */}
				<div className="px-6 pt-6 flex items-center justify-between mb-4">
					<p className="text-xs font-bold uppercase tracking-wider text-slate-500">
						Live Preview
					</p>
					<div className="flex items-center gap-2">
						<button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors">
							<Download size={14} />
						</button>
						<button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors">
							<Printer size={14} />
						</button>
					</div>
				</div>
				{/* Invoice Preview Card */}
				<div className="mx-6 flex-1 overflow-y-auto">
					<div className="bg-white rounded-xl border border-slate-200 shadow-card-md p-6 min-h-[500px]">
						{" "}
						{/* ✅ fixed */}
						{/* Invoice header */}
						<div className="flex items-start justify-between mb-6">
							<div className="flex items-center gap-2">
								<div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
									<span className="text-white text-xs font-bold font-sora">
										L
									</span>
								</div>
								<div>
									<p className="font-sora font-bold text-navy text-sm">
										LedgerFlow
									</p>
									{profile?.company_name && (
										<p className="text-xs text-slate-400">
											{profile.company_name}
										</p>
									)}
								</div>
							</div>
							<div className="text-right">
								<p className="font-sora font-extrabold text-navy text-lg tracking-wide">
									INVOICE
								</p>
								<p className="text-xs text-slate-400">{invoiceNumber}</p>
							</div>
						</div>
						{/* Billed to + Details */}
						<div className="grid grid-cols-2 gap-4 mb-6 pb-4 border-b border-slate-100">
							<div>
								<p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
									Billed To
								</p>
								{selectedClient ? (
									<>
										<p className="text-sm font-bold text-navy">
											{selectedClient.company || selectedClient.name}
										</p>
										<p className="text-xs text-slate-500">
											{selectedClient.address || selectedClient.email}
										</p>
									</>
								) : (
									<p className="text-xs text-slate-400 italic">
										Select a client...
									</p>
								)}
							</div>
							<div className="text-right">
								<p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
									Details
								</p>
								<p className="text-xs text-slate-500">
									Issue Date: {issueDate}
								</p>
								<p className="text-xs text-slate-500">Due Date: {dueDate}</p>
							</div>
						</div>
						{/* Line items preview */}
						<div className="mb-6">
							<div className="grid grid-cols-[1fr_70px_70px] gap-2 mb-2">
								{["Item", "Price", "Total"].map((h) => (
									<p
										key={h}
										className={`text-[10px] font-semibold uppercase tracking-wider text-slate-400 ${
											h !== "Item" ? "text-right" : ""
										}`}
									>
										{h}
									</p>
								))}
							</div>
							<div className="space-y-2">
								{items
									.filter((i) => i.description)
									.map((item) => (
										<div
											key={item.id}
											className="grid grid-cols-[1fr_70px_70px] gap-2"
										>
											<p className="text-xs text-slate-700 truncate">
												{item.description}
											</p>
											<p className="text-xs text-slate-500 text-right">
												{formatCurrency(item.rate)}
											</p>
											<p className="text-xs font-semibold text-navy text-right">
												{formatCurrency(item.quantity * item.rate)}
											</p>
										</div>
									))}
								{items.every((i) => !i.description) && (
									<p className="text-xs text-slate-300 italic text-center py-4">
										Line items will appear here...
									</p>
								)}
							</div>
						</div>
						{/* Totals */}
						<div className="border-t border-slate-100 pt-3 space-y-1.5">
							<div className="flex justify-between">
								<span className="text-xs text-slate-500">Subtotal</span>
								<span className="text-xs font-semibold">
									{formatCurrency(subtotal)}
								</span>
							</div>
							<div className="flex justify-between">
								<span className="text-xs text-slate-500">Tax ({taxRate}%)</span>
								<span className="text-xs font-semibold">
									{formatCurrency(taxAmount)}
								</span>
							</div>
							<div className="flex justify-between pt-2 border-t border-slate-200">
								<span className="text-sm font-bold text-navy">Amount Due</span>
								<span className="text-sm font-bold text-navy">
									{formatCurrency(total)}
								</span>
							</div>
						</div>
						{/* Notes preview */}
						{notes && (
							<div className="mt-4 pt-4 border-t border-slate-100">
								<p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
									Notes
								</p>
								<p className="text-xs text-slate-500 leading-relaxed">
									{notes}
								</p>
							</div>
						)}
					</div>
				</div>
				{/* Action Buttons */}
				<div className="px-6 py-4 flex gap-3 border-t border-slate-200 bg-white">
					<button
						onClick={() => handleSave("draft")}
						disabled={saving}
						className="btn-secondary flex-1 justify-center disabled:opacity-60"
					>
						{saving ? <Loader2 size={14} className="animate-spin" /> : null}
						Save Draft
					</button>
					<button
						onClick={() => handleSave("sent")}
						disabled={saving}
						className="btn-primary flex-1 justify-center disabled:opacity-60"
					>
						{saving ? <Loader2 size={14} className="animate-spin" /> : null}
						Send Invoice
					</button>
				</div>
			</div>
		</div>
	);
}