// import React from 'react'
// // import Sidebar from "@/components/Sidebar";
// // import TopBar from "@/components/TopBar";

// // const page = () => {
// //   return (
// // 		<div className="grid grid-cols-[220px_1fr] min-h-screen">
// // 			<Sidebar />
// // 			<div className="flex flex-col">
// // 				<TopBar />
// // 				<div className="p-4">Analytics</div>
// // 			</div>
// // 		</div>
// // 	);
// // }

// // export default page

import { redirect } from "next/navigation";
import { createClient } from '@/lib/modules/supabase/server';
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown, BarChart2, PieChart } from "lucide-react";

export default async function AnalyticsPage() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/auth/login");

	const { data: invoices } = await supabase
		.from("invoices")
		.select("*")
		.eq("user_id", user.id);

	const all = invoices ?? [];
	const totalRevenue = all
		.filter((i) => i.status === "paid")
		.reduce((s, i) => s + i.total, 0);
	const outstanding = all
		.filter((i) => i.status === "sent")
		.reduce((s, i) => s + i.total, 0);
	const overdue = all
		.filter((i) => i.status === "overdue")
		.reduce((s, i) => s + i.total, 0);
	const recoveryRate =
		all.length > 0
			? Math.round(
					(all.filter((i) => i.status === "paid").length / all.length) * 100,
				)
			: 0;

	const statusBreakdown = [
		{
			label: "Paid",
			count: all.filter((i) => i.status === "paid").length,
			color: "bg-emerald-500",
		},
		{
			label: "Sent",
			count: all.filter((i) => i.status === "sent").length,
			color: "bg-blue-500",
		},
		{
			label: "Overdue",
			count: all.filter((i) => i.status === "overdue").length,
			color: "bg-red-500",
		},
		{
			label: "Draft",
			count: all.filter((i) => i.status === "draft").length,
			color: "bg-slate-400",
		},
	];

	return (
		<div className="p-8 max-w-[1100px]">
			<div className="mb-8">
				<h1 className="font-sora text-2xl font-bold text-navy mb-1">
					Analytics
				</h1>
				<p className="text-slate-500 text-sm">
					Visualize your revenue and invoice performance
				</p>
			</div>

			{/* KPI row */}
			<div className="grid grid-cols-4 gap-4 mb-8">
				{[
					{
						label: "Total Revenue",
						value: formatCurrency(totalRevenue),
						icon: TrendingUp,
						sub: "All paid invoices",
						color: "text-emerald-600 bg-emerald-50",
					},
					{
						label: "Outstanding",
						value: formatCurrency(outstanding),
						icon: BarChart2,
						sub: "Awaiting payment",
						color: "text-blue-600 bg-blue-50",
					},
					{
						label: "Overdue",
						value: formatCurrency(overdue),
						icon: TrendingDown,
						sub: "Requires action",
						color: "text-red-600 bg-red-50",
					},
					{
						label: "Recovery Rate",
						value: `${recoveryRate}%`,
						icon: PieChart,
						sub: "Payment success",
						color: "text-violet-600 bg-violet-50",
					},
				].map(({ label, value, icon: Icon, sub, color }) => (
					<div key={label} className="stat-card shadow-card">
						<div
							className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}
						>
							<Icon size={16} />
						</div>
						<p className="text-xs text-slate-500 mb-0.5">{label}</p>
						<p className="font-sora text-xl font-bold text-navy">{value}</p>
						<p className="text-xs text-slate-400 mt-1">{sub}</p>
					</div>
				))}
			</div>

			{/* Charts */}
			<div className="grid grid-cols-2 gap-5">
				{/* Invoice Status Breakdown */}
				<div className="stat-card shadow-card">
					<h2 className="font-sora font-semibold text-navy mb-5">
						Invoice Status Breakdown
					</h2>
					<div className="space-y-3">
						{statusBreakdown.map(({ label, count, color }) => {
							const pct =
								all.length > 0 ? Math.round((count / all.length) * 100) : 0;
							return (
								<div key={label}>
									<div className="flex items-center justify-between text-sm mb-1">
										<span className="text-slate-600">{label}</span>
										<span className="font-semibold text-navy">
											{count}{" "}
											<span className="text-slate-400 font-normal">
												({pct}%)
											</span>
										</span>
									</div>
									<div className="h-2 bg-slate-100 rounded-full overflow-hidden">
										<div
											className={`h-2 ${color} rounded-full transition-all`}
											style={{ width: `${pct}%` }}
										/>
									</div>
								</div>
							);
						})}
					</div>
					{all.length === 0 && (
						<p className="text-slate-400 text-sm text-center py-8">
							No data yet. Create invoices to see analytics.
						</p>
					)}
				</div>

				{/* Summary */}
				<div className="stat-card shadow-card">
					<h2 className="font-sora font-semibold text-navy mb-5">
						Revenue Summary
					</h2>
					<div className="space-y-4">
						{[
							{ label: "Total Invoices Created", value: all.length },
							{
								label: "Average Invoice Value",
								value:
									all.length > 0
										? formatCurrency(
												all.reduce((s, i) => s + i.total, 0) / all.length,
											)
										: "$0.00",
							},
							{
								label: "Highest Invoice",
								value:
									all.length > 0
										? formatCurrency(Math.max(...all.map((i) => i.total)))
										: "$0.00",
							},
							{ label: "Payment Recovery Rate", value: `${recoveryRate}%` },
						].map(({ label, value }) => (
							<div
								key={label}
								className="flex items-center justify-between py-2 border-b border-slate-50"
							>
								<span className="text-sm text-slate-500">{label}</span>
								<span className="text-sm font-bold text-navy">{value}</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}