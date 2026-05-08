"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { InvoiceWithClient } from "@/lib/types/database";
import {
	Filter,
	Download,
	Eye,
	FileText,
	Mail,
	TrendingUp,
	AlertTriangle,
	FileEdit,
} from "lucide-react";

interface InvoicesPageProps {
	invoices: InvoiceWithClient[];
	stats: {
		totalOutstanding: number;
		totalPaid: number;
		overdueCount: number;
		drafts: number;
		outstandingGrowth: number;
		recoveryRate: number;
	};
}

export default function InvoicesPage({ invoices, stats }: InvoicesPageProps) {
	return (
		<div className="max-w-7xl mx-auto space-y-8">
			{/* Header */}
			<div className="flex items-start justify-between">
				<div>
					<h1 className="text-3xl font-bold text-slate-900">Invoice History</h1>

					<p className="text-slate-600 mt-1">
						Manage and track your business transactions
					</p>
				</div>

				<div className="flex items-center gap-3">
					<Button variant="outline" className="rounded-lg border-slate-200">
						<Filter className="w-4 h-4 mr-2" />
						Filters
					</Button>

					<Button variant="outline" className="rounded-lg border-slate-200">
						<Download className="w-4 h-4 mr-2" />
						Export All
					</Button>
				</div>
			</div>

			{/* Stats */}
			<div className="grid md:grid-cols-4 gap-6">
				<Card className="p-6">
					<p className="text-sm font-medium text-slate-500 mb-2">
						Total Outstanding
					</p>

					<p className="text-2xl font-bold text-slate-900">
						{formatCurrency(stats.totalOutstanding)}
					</p>

					<div className="flex items-center gap-1 mt-2">
						<TrendingUp className="w-3 h-3 text-red-500" />

						<span className="text-xs font-medium text-red-600">
							+{stats.outstandingGrowth}% from last month
						</span>
					</div>
				</Card>

				<Card className="p-6">
					<p className="text-sm font-medium text-slate-500 mb-2">Total Paid</p>

					<p className="text-2xl font-bold text-slate-900">
						{formatCurrency(stats.totalPaid)}
					</p>

					<div className="flex items-center gap-1 mt-2">
						<div className="w-3 h-3 rounded-full bg-green-500" />

						<span className="text-xs font-medium text-green-600">
							{stats.recoveryRate}% recovery rate
						</span>
					</div>
				</Card>

				<Card className="p-6">
					<p className="text-sm font-medium text-slate-500 mb-2">
						Overdue Count
					</p>

					<p className="text-2xl font-bold text-red-600">
						{stats.overdueCount}
					</p>

					<div className="flex items-center gap-1 mt-2">
						<AlertTriangle className="w-3 h-3 text-red-500" />

						<span className="text-xs font-medium text-red-600">
							Requires action
						</span>
					</div>
				</Card>

				<Card className="p-6">
					<p className="text-sm font-medium text-slate-500 mb-2">Drafts</p>

					<p className="text-2xl font-bold text-slate-400">0{stats.drafts}</p>

					<div className="flex items-center gap-1 mt-2">
						<FileEdit className="w-3 h-3 text-slate-400" />

						<span className="text-xs font-medium text-slate-500">
							In progress
						</span>
					</div>
				</Card>
			</div>

			{/* Table */}
			<Card>
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead>
							<tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-100">
								<th className="px-6 py-4">Invoice ID</th>
								<th className="px-6 py-4">Client</th>
								<th className="px-6 py-4">Date</th>
								<th className="px-6 py-4">Amount</th>
								<th className="px-6 py-4">Status</th>
								<th className="px-6 py-4 text-right">Actions</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-slate-100">
							{invoices.map((invoice) => (
								<tr
									key={invoice.id}
									className="hover:bg-slate-50 transition-colors"
								>
									<td className="px-6 py-4">
										<span className="text-sm font-bold text-blue-900">
											#{invoice.invoice_number}
										</span>
									</td>

									<td className="px-6 py-4">
										<div className="flex items-center gap-3">
											<div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
												{invoice.clients?.name
													?.split(" ")
													.map((n) => n[0])
													.join("") || "NA"}
											</div>

											<span className="text-sm font-medium text-slate-900">
												{invoice.clients?.name || "Unknown Client"}
											</span>
										</div>
									</td>

									<td className="px-6 py-4 text-sm text-slate-600">
										{formatDate(invoice.issue_date)}
									</td>

									<td className="px-6 py-4 text-sm font-semibold text-slate-900">
										{formatCurrency(invoice.total)}
									</td>

									<td className="px-6 py-4">
										<Badge
											variant={
												invoice.status === "paid"
													? "success"
													: invoice.status === "overdue"
														? "danger"
														: invoice.status === "sent"
															? "default"
															: "secondary"
											}
											className="text-xs uppercase"
										>
											{invoice.status}
										</Badge>
									</td>

									<td className="px-6 py-4">
										<div className="flex items-center justify-end gap-2">
											<button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
												<Eye className="w-4 h-4" />
											</button>

											<button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
												<FileText className="w-4 h-4" />
											</button>

											<button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
												<Mail className="w-4 h-4" />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
					<p className="text-sm text-slate-500">
						Showing {invoices.length} invoices
					</p>

					<div className="flex items-center gap-2">
						<button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-900 text-white text-sm font-medium">
							1
						</button>
					</div>
				</div>
			</Card>
		</div>
	);
}
