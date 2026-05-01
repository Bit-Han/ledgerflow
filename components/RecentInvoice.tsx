"use client";

import Link from "next/link";
import { Eye } from "lucide-react";

interface Invoice {
	id: string;
	invoice_number: string;
	client_name: string;
	total: number;
	status: string;
}

interface Props {
	invoices: Invoice[];
	loading: boolean;
	avatarColor: (name: string) => string;
	initials: (name: string) => string;
	fmt: (amount: number) => string;
	statusBadge: (status: string) => React.ReactNode;
}

export default function RecentInvoices({
	invoices,
	loading,
	avatarColor,
	initials,
	fmt,
	statusBadge,
}: Props) {
	return (
		<div className="bg-(--surface) border border-(--border) rounded-[14px] p-6">
			{/* Header */}
			<div className="flex justify-between items-center px-6 pt-5 pb-4">
				<h2 className="font-bold text-base">
					Recent Invoices
				</h2>

				<Link
					href="/invoices"
					className="text-[13px] text-(--accent) font-semibold no-underline"
				>
					View All
				</Link>
			</div>

			{/* Table */}
			<table className="w-full border-collapse">
				<thead>
					<tr>
						<th>Invoice ID</th>
						<th>Client</th>
						<th>Amount</th>
						<th>Status</th>
						<th>Action</th>
					</tr>
				</thead>

				<tbody>
					{/* Loading */}
					{loading && (
						<tr>
							<td colSpan={5} className="text-center text-(--text-muted) p-8">
								Loading…
							</td>
						</tr>
					)}

					{/* Data */}
					{!loading &&
						invoices.slice(0, 5).map((inv) => (
							<tr key={inv.id}>
								{/* Invoice ID */}
								<td>
									<Link
										href={`/invoices/${inv.id}`}
										className="text-(--accent) font-semibold no-underline text-[13px]"
									>
										#{inv.invoice_number}
									</Link>
								</td>

								{/* Client */}
								<td>
									<div className="flex items-center gap-2.5">
										<div
											className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-white text-[11px]"
											style={{ background: avatarColor(inv.client_name) }}
										>
											{initials(inv.client_name)}
										</div>

										<span className="text-[13px]">{inv.client_name}</span>
									</div>
								</td>

								{/* Amount */}
								<td className="font-semibold text-[13px]">{fmt(inv.total)}</td>

								{/* Status */}
								<td>{statusBadge(inv.status)}</td>

								{/* Action */}
								<td>
									<Link href={`/invoices/${inv.id}`}>
										<Eye size={15} className="text-(--text-muted)" />
									</Link>
								</td>
							</tr>
						))}

					{/* Empty */}
					{!loading && invoices.length === 0 && (
						<tr>
							<td colSpan={5} className="text-center text-(--text-muted) p-8">
								No invoices yet
							</td>
						</tr>
					)}
				</tbody>
			</table>
		</div>
	);
}
