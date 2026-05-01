// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";
// import RecentInvoices from "@/components/RecentInvoice";
// import type { Invoice } from "@/lib/types";
// import {
// 	TrendingUp,
// 	Clock,
// 	AlertTriangle,
// 	Plus,
// 	UserPlus,
// 	Download,
// 	Send,
// 	Building2,
// 	Zap,
// } from "lucide-react";

// export default function DashboardPage() {
// 	const [invoices, setInvoices] = useState<Invoice[]>([]);
// 	const [user, setUser] = useState<{ name?: string; email?: string } | null>(
// 		null,
// 	);
// 	const [loading, setLoading] = useState(true);

// 	useEffect(() => {
// 		setUser({ name: "Valued Customer", email: "hello@example.com" });
// 		setInvoices([]);
// 		setLoading(false);
// 	}, []);

// 	const totalRevenue = invoices
// 		.filter((i) => i.status === "paid")
// 		.reduce((s, i) => s + i.total, 0);
// 	const pending = invoices.filter(
// 		(i) => i.status === "sent" || i.status === "draft",
// 	);
// 	const pendingAmount = pending.reduce((s, i) => s + i.total, 0);
// 	const overdueInvoices = invoices.filter((i) => i.status === "overdue");
// 	const overdueAmount = overdueInvoices.reduce((s, i) => s + i.total, 0);

// 	const fmt = (n: number) =>
// 		new Intl.NumberFormat("en-NG", {
// 			style: "currency",
// 			currency: "NGN",
// 		}).format(n);

// 	const statusBadge = (status: string) => {
// 		const cls: Record<string, string> = {
// 			paid: "badge badge-paid",
// 			draft: "badge badge-draft",
// 			sent: "badge badge-sent",
// 			overdue: "badge badge-overdue",
// 		};
// 		return <span className={cls[status] || "badge badge-draft"}>{status}</span>;
// 	};

// 	const avatarColor = (name: string) => {
// 		const colors = [
// 			"#0f2d5e",
// 			"#2563eb",
// 			"#7c3aed",
// 			"#0891b2",
// 			"#059669",
// 			"#dc2626",
// 			"#d97706",
// 		];
// 		const idx = name.charCodeAt(0) % colors.length;
// 		return colors[idx];
// 	};

// 	const initials = (name: string) =>
// 		name
// 			.split(" ")
// 			.map((n) => n[0])
// 			.join("")
// 			.slice(0, 2)
// 			.toUpperCase();

// 	const daysLeft = 14;
// 	const firstName =
// 		user?.name?.split(" ")[0] || user?.email?.split("@")[0] || "there";

// 	return (
// 		<div className="grid grid-cols-[220px_1fr] min-h-screen">
// 			<Sidebar />
// 			<div className="flex flex-col min-h-screen">
// 				<TopBar user={user} />
// 				<main className="flex-1 p-8 bg-(--bg)">
// 					{/* Header */}
// 					<div className="flex items-start justify-between mb-7">
// 						<div>
// 							<h1 className="font-(--font-display) text-[28px] text-(--text-primary)">
// 								Financial Overview
// 							</h1>
// 							<p className="text-sm text-(--text-secondary) mt-0.75">
// 								Welcome back, {firstName}. Your billing cycle ends in {daysLeft}{" "}
// 								days.
// 							</p>
// 						</div>
// 						<Link
// 							href="/invoices/new"
// 							className="inline-flex items-center gap-1.5 rounded-lg text-sm cursor-pointer transition-all duration-150 border-0 font-(--font-body) bg-(--navy) text-white py-3 px-6 text-[15px]"
// 						>
// 							<Plus size={18} /> Create New Invoice
// 						</Link>
// 					</div>

// 					{/* Stat cards */}
// 					<div className="grid grid-cols-3 gap-4 mb-6">
// 						{/* Total Revenue */}
// 						<div className="bg-(--surface) border border-(--border) rounded-[14px] py-5 px-6">
// 							<div className="flex justify-between items-start mb-4">
// 								<div className="w-11 h-11 bg-[#eff6ff] rounded-xl flex items-center justify-center">
// 									<TrendingUp size={20} color="var(--accent)" />
// 								</div>
// 								<span className="bg-[#dcfce7] text-[#16a34a] text-[11px] font-bold py-0.75 px-2.5 rounded-full">
// 									MONTHLY +12.5%
// 								</span>
// 							</div>
// 							<div className="text-[13px] text-(--text-secondary) mb-1">
// 								Total Revenue
// 							</div>
// 							<div className="font-(--font-display) text-[28px] text-(--text-primary)">
// 								{fmt(totalRevenue)}
// 							</div>
// 						</div>

// 						{/* Pending Invoices */}
// 						<div className="bg-(--surface) border border-(--border) rounded-[14px] py-5 px-6">
// 							<div className="flex justify-between items-start mb-4">
// 								<div className="w-11 h-11 bg-[#eff6ff] rounded-xl flex items-center justify-center">
// 									<Clock size={20} color="var(--accent)" />
// 								</div>
// 								<span className="bg-[#dbeafe] text-[#2563eb] text-[11px] font-bold py-0.75 px-2.5 rounded-full">
// 									{pending.length} INVOICES
// 								</span>
// 							</div>
// 							<div className="text-[13px] text-(--text-secondary) mb-1">
// 								Pending Invoices
// 							</div>
// 							<div className="text-[28px] font-extrabold text-(--text-primary)">
// 								{fmt(pendingAmount)}
// 							</div>
// 						</div>

// 						{/* Overdue */}
// 						<div className="bg-(--surface) border border-(--border) rounded-[14px] py-5 px-6">
// 							<div className="flex justify-between items-start mb-4">
// 								<div className="w-11 h-11 bg-[#fff1f2] rounded-xl flex items-center justify-center">
// 									<AlertTriangle size={20} color="#ef4444" />
// 								</div>
// 								<span className="bg-[#fee2e2] text-[#dc2626] text-[11px] font-bold py-0.75 px-2.5 rounded-full">
// 									URGENT
// 								</span>
// 							</div>
// 							<div className="text-[13px] text-(--text-secondary) mb-1">
// 								Overdue Amount
// 							</div>
// 							<div className="text-[28px] font-extrabold text-[#ef4444]">
// 								{fmt(overdueAmount)}
// 							</div>
// 						</div>
// 					</div>

// 					{/* Bottom grid */}
// 					<div className="grid grid-cols-[1fr_320px] gap-5">
// 						<RecentInvoices
// 							invoices={invoices}
// 							loading={loading}
// 							avatarColor={avatarColor}
// 							initials={initials}
// 							fmt={fmt}
// 							statusBadge={statusBadge}
// 						/>
// 						{/* Recent invoices */}
// 						{/* Right column */}
// 						<div className="flex flex-col gap-4">
// 							{/* Quick actions */}
// 							<div className="bg-(--surface) border border-(--border) rounded-[14px] p-6">
// 								<h2 className="font-bold text-base mb-4">Quick Actions</h2>
// 								<div className="grid grid-cols-2 gap-6">
// 									{[
// 										{ icon: UserPlus, label: "Add Client", href: "/clients" },
// 										{ icon: Download, label: "Export CSV", href: "/invoices" },
// 										{ icon: Send, label: "Send Reminder", href: "/invoices" },
// 										{
// 											icon: Building2,
// 											label: "Connect Bank",
// 											href: "/settings",
// 										},
// 									].map(({ icon: Icon, label, href }) => (
// 										<Link
// 											key={label}
// 											href={href}
// 											className="flex flex-col items-center gap-2 py-4 px-3 border border-(--border) rounded-[10px] no-underline text-(--text-primary) text-xs font-medium transition-colors duration-100 hover:bg-gray-50"
// 											onMouseEnter={(e) =>
// 												(e.currentTarget.style.background = "#f8fafc")
// 											}
// 											onMouseLeave={(e) =>
// 												(e.currentTarget.style.background = "white")
// 											}
// 										>
// 											<Icon size={20} color="var(--navy)" />
// 											{label}
// 										</Link>
// 									))}
// 								</div>
// 							</div>

// 							{/* Platform insights */}
// 							<div className="bg-(--navy) rounded-[14px] py-5 px-6 text-white">
// 								<h3 className="font-(--font-display) text-[15px] mb-2">
// 									Platform Insights
// 								</h3>
// 								<p className="text-xs text-[rgba(255,255,255,0.7)] leading-[1.6] mb-4">
// 									You&apos;ve saved 42 hours this month using LedgerFlow
// 									automation.
// 								</p>
// 								<div className="flex items-center gap-3">
// 									<div className="w-10 h-10 rounded-full border-2 border-[rgba(255,255,255,0.3)] flex items-center justify-center">
// 										<Zap size={18} color="white" />
// 									</div>
// 									<div>
// 										<div className="text-[10px] text-[rgba(255,255,255,0.6)] tracking-[0.08em] uppercase">
// 											Efficiency Rate
// 										</div>
// 										<div className="text-[22px] font-extrabold">96.4%</div>
// 									</div>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</main>
// 			</div>
// 		</div>
// 	);
// }






import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/modules/supabase/server";
import {
    TrendingUp,
    Clock,
    AlertTriangle,
    Plus,
    UserPlus,
    Download,
    Send,
    Building2,
    Zap,
} from "lucide-react";
import { formatCurrency, formatDate, statusConfig } from "@/lib/utils";

export default async function DashboardPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/auth/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .single();

    // Fetch stats
    const [invoicesResult, clientsResult] = await Promise.all([
        supabase
            .from("invoices")
            .select("*, clients(name, company)")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false }),
        supabase.from("clients").select("id").eq("user_id", user.id),
    ]);

    const invoices = invoicesResult.data ?? [];
    const totalClients = clientsResult.data?.length ?? 0;

    const totalRevenue = invoices
        .filter((i) => i.status === "paid")
        .reduce((sum, i) => sum + i.total, 0);

    const pendingInvoices = invoices.filter(
        (i) => i.status === "sent" || i.status === "draft",
    );
    const pendingAmount = pendingInvoices.reduce((sum, i) => sum + i.total, 0);

    const overdueInvoices = invoices.filter((i) => i.status === "overdue");
    const overdueAmount = overdueInvoices.reduce((sum, i) => sum + i.total, 0);

    const recentInvoices = invoices.slice(0, 4);

    const firstName = profile?.full_name?.split(" ")[0] || "there";

    return (
        <div className="p-8 max-w-275">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="font-sora text-2xl font-bold text-navy mb-1">
                        Financial Overview
                    </h1>
                    <p className="text-slate-500 text-sm">
                        Welcome back, {firstName}. Your billing cycle ends in 14 days.
                    </p>
                </div>
                <Link
                    href="/dashboard/invoices/new"
                    className="btn-primary px-5 py-2.5"
                >
                    <Plus size={16} />
                    Create New Invoice
                </Link>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-5 mb-8">
                {/* Total Revenue */}
                <div className="stat-card shadow-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                            <TrendingUp size={18} className="text-blue-600" />
                        </div>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            MONTHLY +12.5%
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-1">Total Revenue</p>
                    <p className="font-sora text-2xl font-bold text-navy">
                        {formatCurrency(totalRevenue)}
                    </p>
                </div>

                {/* Pending Invoices */}
                <div className="stat-card shadow-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                            <Clock size={18} className="text-amber-600" />
                        </div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                            {pendingInvoices.length} INVOICES
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-1">Pending Invoices</p>
                    <p className="font-sora text-2xl font-bold text-navy">
                        {formatCurrency(pendingAmount)}
                    </p>
                </div>

                {/* Overdue */}
                <div className="stat-card shadow-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                            <AlertTriangle size={18} className="text-red-500" />
                        </div>
                        <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                            URGENT
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-1">Overdue Amount</p>
                    <p className="font-sora text-2xl font-bold text-red-600">
                        {formatCurrency(overdueAmount)}
                    </p>
                </div>
            </div>

            {/* Bottom section */}
            <div className="grid grid-cols-[1fr_280px] gap-5">
                {/* Recent Invoices Table */}
                <div className="stat-card shadow-card">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-sora font-semibold text-navy text-base">
                            Recent Invoices
                        </h2>
                        <Link
                            href="/dashboard/invoices"
                            className="text-sm text-blue-600 font-medium hover:underline"
                        >
                            View All
                        </Link>
                    </div>

                    {recentInvoices.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                                <Clock size={20} className="text-slate-400" />
                            </div>
                            <p className="text-slate-500 text-sm font-medium">
                                No invoices yet
                            </p>
                            <p className="text-slate-400 text-xs mt-1">
                                Create your first invoice to get started
                            </p>
                            <Link
                                href="/dashboard/invoices/new"
                                className="btn-primary mt-4 text-xs px-4 py-2 inline-flex"
                            >
                                <Plus size={13} /> New Invoice
                            </Link>
                        </div>
                    ) : (
                        <table className="w-full data-table">
                            <thead>
                                <tr>
                                    <th>Invoice ID</th>
                                    <th>Client</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentInvoices.map((invoice) => {
                                    const config = statusConfig[invoice.status];
                                    const clientName =
                                        (invoice.clients as any)?.company ||
                                        (invoice.clients as any)?.name ||
                                        "—";
                                    const clientInitials =
                                        clientName !== "—"
                                            ? clientName
                                                    .split(" ")
                                                    .map((w: string) => w[0])
                                                    .join("")
                                                    .slice(0, 2)
                                                    .toUpperCase()
                                            : "?";

                                    return (
                                        <tr key={invoice.id} className="cursor-pointer">
                                            <td>
                                                <Link
                                                    href={`/dashboard/invoices/${invoice.id}`}
                                                    className="text-blue-600 font-semibold text-sm hover:underline"
                                                >
                                                    #{invoice.invoice_number}
                                                </Link>
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center">
                                                        <span className="text-[10px] font-bold text-slate-600">
                                                            {clientInitials}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm text-slate-700">
                                                        {clientName}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="font-semibold text-navy">
                                                {formatCurrency(invoice.total)}
                                            </td>
                                            <td>
                                                <span
                                                    className={config?.className ?? "badge badge-draft"}
                                                >
                                                    {config?.label ?? invoice.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Right column */}
                <div className="space-y-5">
                    {/* Quick Actions */}
                    <div className="stat-card shadow-card">
                        <h2 className="font-sora font-semibold text-navy text-base mb-4">
                            Quick Actions
                        </h2>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                {
                                    icon: UserPlus,
                                    label: "Add Client",
                                    href: "/dashboard/clients",
                                },
                                { icon: Download, label: "Export CSV", href: "#" },
                                {
                                    icon: Send,
                                    label: "Send Reminder",
                                    href: "/dashboard/invoices",
                                },
                                {
                                    icon: Building2,
                                    label: "Connect Bank",
                                    href: "/dashboard/settings",
                                },
                            ].map(({ icon: Icon, label, href }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all group"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center transition-colors">
                                        <Icon size={16} className="text-slate-600" />
                                    </div>
                                    <span className="text-xs font-medium text-slate-600 text-center leading-tight">
                                        {label}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Platform Insights */}
                    <div className="bg-navy text-white rounded-xl p-5">
                        <h3 className="font-sora font-semibold text-sm mb-2">
                            Platform Insights
                        </h3>
                        <p className="text-slate-300 text-xs leading-relaxed mb-4">
                            You&apos;ve saved 42 hours this month using LedgerFlow automation.
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full border-2 border-white/20 flex items-center justify-center shrink-0">
                                <Zap size={16} className="text-white" />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                                    Efficiency Rate
                                </p>
                                <p className="font-sora text-xl font-extrabold">98.4%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
