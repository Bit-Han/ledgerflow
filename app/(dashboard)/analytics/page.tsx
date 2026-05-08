// import { redirect } from "next/navigation";
// import { createClient } from '@/lib/modules/supabase/server';
// import { formatCurrency } from "@/lib/utils";
// import { TrendingUp, TrendingDown, BarChart2, PieChart } from "lucide-react";

// export default async function AnalyticsPage() {
// 	const supabase = await createClient();
// 	const {
// 		data: { user },
// 	} = await supabase.auth.getUser();
// 	if (!user) redirect("/auth/login");

// 	const { data: invoices } = await supabase
// 		.from("invoices")
// 		.select("*")
// 		.eq("user_id", user.id);

// 	const all = invoices ?? [];
// 	const totalRevenue = all
// 		.filter((i) => i.status === "paid")
// 		.reduce((s, i) => s + i.total, 0);
// 	const outstanding = all
// 		.filter((i) => i.status === "sent")
// 		.reduce((s, i) => s + i.total, 0);
// 	const overdue = all
// 		.filter((i) => i.status === "overdue")
// 		.reduce((s, i) => s + i.total, 0);
// 	const recoveryRate =
// 		all.length > 0
// 			? Math.round(
// 					(all.filter((i) => i.status === "paid").length / all.length) * 100,
// 				)
// 			: 0;

// 	const statusBreakdown = [
// 		{
// 			label: "Paid",
// 			count: all.filter((i) => i.status === "paid").length,
// 			color: "bg-emerald-500",
// 		},
// 		{
// 			label: "Sent",
// 			count: all.filter((i) => i.status === "sent").length,
// 			color: "bg-blue-500",
// 		},
// 		{
// 			label: "Overdue",
// 			count: all.filter((i) => i.status === "overdue").length,
// 			color: "bg-red-500",
// 		},
// 		{
// 			label: "Draft",
// 			count: all.filter((i) => i.status === "draft").length,
// 			color: "bg-slate-400",
// 		},
// 	];

// 	return (
// 		<div className="p-8 max-w-[1100px]">
// 			<div className="mb-8">
// 				<h1 className="font-sora text-2xl font-bold text-navy mb-1">
// 					Analytics
// 				</h1>
// 				<p className="text-slate-500 text-sm">
// 					Visualize your revenue and invoice performance
// 				</p>
// 			</div>

// 			{/* KPI row */}
// 			<div className="grid grid-cols-4 gap-4 mb-8">
// 				{[
// 					{
// 						label: "Total Revenue",
// 						value: formatCurrency(totalRevenue),
// 						icon: TrendingUp,
// 						sub: "All paid invoices",
// 						color: "text-emerald-600 bg-emerald-50",
// 					},
// 					{
// 						label: "Outstanding",
// 						value: formatCurrency(outstanding),
// 						icon: BarChart2,
// 						sub: "Awaiting payment",
// 						color: "text-blue-600 bg-blue-50",
// 					},
// 					{
// 						label: "Overdue",
// 						value: formatCurrency(overdue),
// 						icon: TrendingDown,
// 						sub: "Requires action",
// 						color: "text-red-600 bg-red-50",
// 					},
// 					{
// 						label: "Recovery Rate",
// 						value: `${recoveryRate}%`,
// 						icon: PieChart,
// 						sub: "Payment success",
// 						color: "text-violet-600 bg-violet-50",
// 					},
// 				].map(({ label, value, icon: Icon, sub, color }) => (
// 					<div key={label} className="stat-card shadow-card">
// 						<div
// 							className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}
// 						>
// 							<Icon size={16} />
// 						</div>
// 						<p className="text-xs text-slate-500 mb-0.5">{label}</p>
// 						<p className="font-sora text-xl font-bold text-navy">{value}</p>
// 						<p className="text-xs text-slate-400 mt-1">{sub}</p>
// 					</div>
// 				))}
// 			</div>

// 			{/* Charts */}
// 			<div className="grid grid-cols-2 gap-5">
// 				{/* Invoice Status Breakdown */}
// 				<div className="stat-card shadow-card">
// 					<h2 className="font-sora font-semibold text-navy mb-5">
// 						Invoice Status Breakdown
// 					</h2>
// 					<div className="space-y-3">
// 						{statusBreakdown.map(({ label, count, color }) => {
// 							const pct =
// 								all.length > 0 ? Math.round((count / all.length) * 100) : 0;
// 							return (
// 								<div key={label}>
// 									<div className="flex items-center justify-between text-sm mb-1">
// 										<span className="text-slate-600">{label}</span>
// 										<span className="font-semibold text-navy">
// 											{count}{" "}
// 											<span className="text-slate-400 font-normal">
// 												({pct}%)
// 											</span>
// 										</span>
// 									</div>
// 									<div className="h-2 bg-slate-100 rounded-full overflow-hidden">
// 										<div
// 											className={`h-2 ${color} rounded-full transition-all`}
// 											style={{ width: `${pct}%` }}
// 										/>
// 									</div>
// 								</div>
// 							);
// 						})}
// 					</div>
// 					{all.length === 0 && (
// 						<p className="text-slate-400 text-sm text-center py-8">
// 							No data yet. Create invoices to see analytics.
// 						</p>
// 					)}
// 				</div>

// 				{/* Summary */}
// 				<div className="stat-card shadow-card">
// 					<h2 className="font-sora font-semibold text-navy mb-5">
// 						Revenue Summary
// 					</h2>
// 					<div className="space-y-4">
// 						{[
// 							{ label: "Total Invoices Created", value: all.length },
// 							{
// 								label: "Average Invoice Value",
// 								value:
// 									all.length > 0
// 										? formatCurrency(
// 												all.reduce((s, i) => s + i.total, 0) / all.length,
// 											)
// 										: "$0.00",
// 							},
// 							{
// 								label: "Highest Invoice",
// 								value:
// 									all.length > 0
// 										? formatCurrency(Math.max(...all.map((i) => i.total)))
// 										: "$0.00",
// 							},
// 							{ label: "Payment Recovery Rate", value: `${recoveryRate}%` },
// 						].map(({ label, value }) => (
// 							<div
// 								key={label}
// 								className="flex items-center justify-between py-2 border-b border-slate-50"
// 							>
// 								<span className="text-sm text-slate-500">{label}</span>
// 								<span className="text-sm font-bold text-navy">{value}</span>
// 							</div>
// 						))}
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }




import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	RevenueChart,
	InvoiceStatusChart,
	ClientGrowthChart,
	BarChartComponent,
} from "@/components/charts/revenue-chart";
import { redirect } from "next/navigation";
import { createClient } from '@/lib/modules/supabase/server';
import { formatCurrency } from "@/lib/utils";
import {
	TrendingUp,
	Users,
	FileText,
	DollarSign,
	ArrowUpRight,
	ArrowDownRight,
	Calendar,
} from "lucide-react";

export default async function AnalyticsPage() {

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/login");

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

	// 			const statusBreakdown = [
	// 	{
	// 		label: "Paid",
	// 		count: all.filter((i) => i.status === "paid").length,
	// 		color: "bg-emerald-500",
	// 	},
	// 	{
	// 		label: "Sent",
	// 		count: all.filter((i) => i.status === "sent").length,
	// 		color: "bg-blue-500",
	// 	},
	// 	{
	// 		label: "Overdue",
	// 		count: all.filter((i) => i.status === "overdue").length,
	// 		color: "bg-red-500",
	// 	},
	// 	{
	// 		label: "Draft",
	// 		count: all.filter((i) => i.status === "draft").length,
	// 		color: "bg-slate-400",
	// 	},
	// ];

	return (
		<div className="max-w-7xl mx-auto space-y-8">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
				<p className="text-slate-600 mt-1">
					Track your business performance and financial health
				</p>
			</div>

			{/* KPI Cards */}
			<div className="grid md:grid-cols-4 gap-6">
				<Card className="p-6">
					<div className="flex items-center justify-between mb-4">
						<div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
							<DollarSign className="w-5 h-5 text-blue-700" />
						</div>
						<Badge variant="success" className="text-xs">
							+24.5%
						</Badge>
					</div>
					<p className="text-sm text-slate-500 font-medium mb-1">
						Total Revenue (YTD)
					</p>
					<p className="text-2xl font-bold text-slate-900">
						{formatCurrency(totalRevenue)}
					</p>
				</Card>

				<Card className="p-6">
					<div className="flex items-center justify-between mb-4">
						<div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
							<FileText className="w-5 h-5 text-green-600" />
						</div>
						<Badge variant="success" className="text-xs">
							+18.2%
						</Badge>
					</div>
					<p className="text-sm text-slate-500 font-medium mb-1">
						Invoices Sent
					</p>
					<p className="text-2xl font-bold text-slate-900">{outstanding}</p>
				</Card>

				<Card className="p-6">
					<div className="flex items-center justify-between mb-4">
						<div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
							<Users className="w-5 h-5 text-purple-600" />
						</div>
						<Badge variant="success" className="text-xs">
							+8.4%
						</Badge>
					</div>
					<p className="text-sm text-slate-500 font-medium mb-1">
						Active Clients
					</p>
					<p className="text-2xl font-bold text-slate-900">142</p>
				</Card>

				<Card className="p-6">
					<div className="flex items-center justify-between mb-4">
						<div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
							<TrendingUp className="w-5 h-5 text-orange-600" />
						</div>
						<Badge variant="warning" className="text-xs">
							-2.1%
						</Badge>
					</div>
					<p className="text-sm text-slate-500 font-medium mb-1">
						Avg. Invoice Value
					</p>
					<p className="text-2xl font-bold text-slate-900">
						{formatCurrency(2840)}
					</p>
				</Card>
			</div>

			{/* Revenue Chart */}
			<Card className="p-6">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-lg font-semibold text-slate-900">
							Revenue vs Expenses
						</h2>
						<p className="text-sm text-slate-500">
							Monthly financial breakdown
						</p>
					</div>
					<div className="flex items-center gap-4">
						<div className="flex items-center gap-2">
							<div className="w-3 h-3 rounded-full bg-blue-900" />
							<span className="text-xs text-slate-600">Revenue</span>
						</div>
						<div className="flex items-center gap-2">
							<div className="w-3 h-3 rounded-full bg-slate-300" />
							<span className="text-xs text-slate-600">Expenses</span>
						</div>
					</div>
				</div>
				<RevenueChart />
			</Card>

			<div className="grid lg:grid-cols-2 gap-8">
				{/* Invoice Status */}
				<Card className="p-6">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h2 className="text-lg font-semibold text-slate-900">
								Invoice Status Distribution
							</h2>
							<p className="text-sm text-slate-500">
								Current invoice breakdown by status
							</p>
						</div>
					</div>
					<div className="flex items-center gap-8">
						<div className="w-1/2">
							<InvoiceStatusChart />
						</div>
						<div className="w-1/2 space-y-3">
							{[
								{ label: "Paid", value: 65, color: "bg-green-500" },
								{ label: "Pending", value: 20, color: "bg-blue-500" },
								{ label: "Overdue", value: 10, color: "bg-red-500" },
								{ label: "Draft", value: 5, color: "bg-slate-400" },
							].map((item) => (
								<div
									key={item.label}
									className="flex items-center justify-between"
								>
									<div className="flex items-center gap-2">
										<div className={`w-3 h-3 rounded-full ${item.color}`} />
										<span className="text-sm text-slate-600">{item.label}</span>
									</div>
									<span className="text-sm font-semibold text-slate-900">
										{item.value}%
									</span>
								</div>
							))}
						</div>
					</div>
				</Card>

				{/* Client Growth */}
				<Card className="p-6">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h2 className="text-lg font-semibold text-slate-900">
								Client Growth
							</h2>
							<p className="text-sm text-slate-500">
								New client acquisitions over time
							</p>
						</div>
					</div>
					<ClientGrowthChart />
				</Card>
			</div>

			{/* Top Clients Table */}
			<Card className="p-6">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-lg font-semibold text-slate-900">
							Top Performing Clients
						</h2>
						<p className="text-sm text-slate-500">
							Clients by total revenue generated
						</p>
					</div>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead>
							<tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-100">
								<th className="pb-3">Client</th>
								<th className="pb-3">Company</th>
								<th className="pb-3 text-right">Total Revenue</th>
								<th className="pb-3 text-right">Invoices</th>
								<th className="pb-3 text-right">Growth</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100">
							{[
								{
									name: "Marcus Knight",
									company: "Knight Legal Partners",
									revenue: 124900,
									invoices: 28,
									growth: 32.5,
								},
								{
									name: "Jordan Dalman",
									company: "Alpha Design Studio",
									revenue: 42500,
									invoices: 12,
									growth: 40.2,
								},
								{
									name: "Sarah Chen",
									company: "Nova Technology",
									revenue: 18200,
									invoices: 4,
									growth: 15.8,
								},
								{
									name: "Elena Aris",
									company: "Lumina Creative",
									revenue: 9800,
									invoices: 3,
									growth: 8.3,
								},
								{
									name: "David Miller",
									company: "Peak Logistics Corp",
									revenue: 3450,
									invoices: 1,
									growth: -5.2,
								},
							].map((client, i) => (
								<tr key={i} className="hover:bg-slate-50 transition-colors">
									<td className="py-4">
										<div className="flex items-center gap-3">
											<div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
												{client.name
													.split(" ")
													.map((n) => n[0])
													.join("")}
											</div>
											<span className="text-sm font-medium text-slate-900">
												{client.name}
											</span>
										</div>
									</td>
									<td className="py-4 text-sm text-slate-600">
										{client.company}
									</td>
									<td className="py-4 text-sm font-semibold text-slate-900 text-right">
										{formatCurrency(client.revenue)}
									</td>
									<td className="py-4 text-sm text-slate-600 text-right">
										{client.invoices}
									</td>
									<td className="py-4 text-right">
										<div
											className={`flex items-center justify-end gap-1 text-sm font-medium ${client.growth >= 0 ? "text-green-600" : "text-red-600"}`}
										>
											{client.growth >= 0 ? (
												<ArrowUpRight className="w-4 h-4" />
											) : (
												<ArrowDownRight className="w-4 h-4" />
											)}
											{Math.abs(client.growth)}%
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
