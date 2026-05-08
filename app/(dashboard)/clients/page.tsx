import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/modules/supabase/server";
import { Download, UserPlus, SlidersHorizontal } from "lucide-react";
import { formatCurrency, getInitials, statusConfig } from "@/lib/utils";

export default async function ClientsPage() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/auth/login");

	const { data: clients } = await supabase
		.from("clients")
		.select("*")
		.eq("user_id", user.id)
		.order("created_at", { ascending: false });

	const all = clients ?? [];
	const totalActive = all.filter((c) => c.status !== "archived").length;

	// Net growth placeholder
	const netGrowth = "8.4%";
	const topRegion = "North America";

	// Highlight top client
	const topClient = [...all].sort(
		(a, b) => b.total_invoiced - a.total_invoiced,
	)[0];

	const avatarColors = [
		"bg-blue-100 text-blue-700",
		"bg-violet-100 text-violet-700",
		"bg-emerald-100 text-emerald-700",
		"bg-amber-100 text-amber-700",
		"bg-rose-100 text-rose-700",
		"bg-sky-100 text-sky-700",
	];

	return (
		<div className="p-8 max-w-275">
			{/* Header */}
			<div className="flex items-start justify-between mb-8">
				<div>
					<h1 className="font-sora text-2xl font-bold text-navy mb-1">
						Client Directory
					</h1>
					<p className="text-slate-500 text-sm">
						Manage your business relationships and track lifetime value from a
						single, editorial interface.
					</p>
				</div>
				<div className="flex items-center gap-2">
					<button className="btn-secondary gap-2">
						<Download size={14} />
						Export
					</button>
					<Link href="/dashboard/clients/new" className="btn-primary gap-2">
						<UserPlus size={15} />
						Add New Client
					</Link>
				</div>
			</div>

			{/* Stats row */}
			<div className="grid grid-cols-3 gap-4 mb-8">
				{/* Total Active */}
				<div className="stat-card shadow-card">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-xs text-slate-500 mb-1">
								Total Active Clients
							</p>
							<p className="font-sora text-4xl font-extrabold text-navy">
								{totalActive}
							</p>
							<p className="text-xs text-emerald-600 font-semibold mt-2">
								↑ +12% from last month
							</p>
						</div>
						<div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
							<svg width="28" height="22" viewBox="0 0 28 22" fill="none">
								<circle cx="10" cy="10" r="7" fill="#cbd5e1" />
								<circle cx="18" cy="10" r="7" fill="#94a3b8" />
								<circle cx="25" cy="13" r="5" fill="#64748b" />
							</svg>
						</div>
					</div>
				</div>

				{/* Net Growth — navy highlighted */}
				<div className="bg-navy rounded-xl p-6 text-white shadow-card">
					<p className="text-xs text-slate-400 uppercase tracking-widest mb-1">
						Net Growth
					</p>
					<p className="font-sora text-4xl font-extrabold mb-1">{netGrowth}</p>
					<p className="text-xs text-slate-400">Acquisition rate 2024</p>
				</div>

				{/* Top Region */}
				<div className="stat-card shadow-card">
					<p className="text-xs text-slate-500 mb-1">Top Region</p>
					<p className="font-sora text-2xl font-extrabold text-navy">
						{topRegion}
					</p>
					<div className="mt-3 h-1 bg-slate-100 rounded-full">
						<div className="h-1 bg-navy rounded-full w-3/4" />
					</div>
				</div>
			</div>

			{/* Filters + Search */}
			<div className="flex items-center gap-3 mb-4">
				<div className="flex-1">
					<div className="relative">
						<svg
							className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
						>
							<circle cx="11" cy="11" r="8" />
							<path d="m21 21-4.35-4.35" />
						</svg>
						<input
							type="text"
							placeholder="Filter by name, email, or company..."
							className="w-full max-w-sm pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 placeholder:text-slate-400"
						/>
					</div>
				</div>
				<div className="flex items-center gap-2">
					{["All", "VIP", "Pending", "Archived"].map((tab, i) => (
						<button
							key={tab}
							className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
								i === 0
									? "bg-navy text-white"
									: "text-slate-500 hover:bg-slate-100"
							}`}
						>
							{tab}
						</button>
					))}
					<button className="btn-secondary gap-1.5 py-2 px-3 text-xs">
						<SlidersHorizontal size={13} />
						More
					</button>
				</div>
			</div>

			{/* Table */}
			<div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
				{all.length === 0 ? (
					<div className="text-center py-20">
						<div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
							<UserPlus size={22} className="text-slate-400" />
						</div>
						<h3 className="font-sora font-semibold text-navy mb-1">
							No clients yet
						</h3>
						<p className="text-slate-400 text-sm mb-6">
							Add your first client to start managing relationships
						</p>
						<Link
							href="/clients/new"
							className="flex items-center justify-center gap-2 bg-blue-900 text-white rounded-lg py-3 text-sm font-medium hover:bg-blue-950 transition-colors mb-4"
						>
							<UserPlus size={15} />
							Add Client
						</Link>
					</div>
				) : (
					<table className="w-full data-table">
						<thead>
							<tr>
								<th>Client Details</th>
								<th>Company</th>
								<th>Status</th>
								<th className="text-right">Total Invoiced</th>
							</tr>
						</thead>
						<tbody>
							{all.map((client, idx) => {
								const initials = getInitials(client.name);
								const colorClass = avatarColors[idx % avatarColors.length];
								const sc = statusConfig[client.status];

								return (
									<tr key={client.id} className="cursor-pointer">
										<td>
											<div className="flex items-center gap-3">
												<div
													className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${colorClass}`}
												>
													{initials}
												</div>
												<div>
													<p className="font-semibold text-navy text-sm">
														{client.name}
													</p>
													<p className="text-slate-400 text-xs">
														{client.email}
													</p>
												</div>
											</div>
										</td>
										<td className="text-sm text-slate-600">
											{client.company || "—"}
										</td>
										<td>
											<span className={sc?.className ?? "badge badge-active"}>
												{sc?.label ?? client.status}
											</span>
										</td>
										<td className="text-right">
											<p className="font-semibold text-navy text-sm">
												{formatCurrency(client.total_invoiced)}
											</p>
											<p className="text-slate-400 text-xs">
												{client.invoice_count} invoice
												{client.invoice_count !== 1 ? "s" : ""}
											</p>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				)}

				{all.length > 0 && (
					<div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
						<p className="text-xs text-slate-500">
							Showing <span className="font-semibold">5</span> of{" "}
							<span className="font-semibold">{all.length}</span> clients
						</p>
						<div className="flex items-center gap-1">
							<button className="w-7 h-7 rounded-md text-slate-400 hover:bg-slate-100 flex items-center justify-center text-xs">
								‹
							</button>
							<button className="w-7 h-7 rounded-md bg-navy text-white flex items-center justify-center text-xs font-semibold">
								1
							</button>
							<button className="w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs">
								2
							</button>
							<button className="w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs">
								3
							</button>
							<button className="w-7 h-7 rounded-md text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs">
								›
							</button>
						</div>
					</div>
				)}
			</div>

			{/* AI Insights Banner */}
			{topClient && (
				<div className="mt-6 bg-navy rounded-xl px-8 py-6 flex items-center justify-between">
					<div>
						<h3 className="font-sora text-lg font-bold text-white mb-1">
							Identify high-growth opportunities.
						</h3>
						<p className="text-slate-300 text-sm max-w-xl leading-relaxed">
							Our AI analyzed your client data.{" "}
							{topClient.company || topClient.name}'s volume has increased this
							quarter. Consider offering them an enterprise subscription to lock
							in their loyalty.
						</p>
					</div>
					<button className="btn-secondary shrink-0 ml-6 bg-white/10 border-white/20 text-white hover:bg-white/20">
						View Insights
					</button>
				</div>
			)}
		</div>
	);
}