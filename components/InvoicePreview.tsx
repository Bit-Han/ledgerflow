"use client";
// components/InvoicePreview.tsx
// Live preview panel on the right side of the invoice creation page (matches image 2)

import type { InvoiceFormData } from "@/lib/types/types";

interface Props {
	data: InvoiceFormData;
}

const fmt = (n: number) =>
	new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
		n,
	);

export default function InvoicePreview({ data }: Props) {
	const subtotal = data.line_items.reduce((s, i) => s + i.amount, 0);
	const taxAmount = (subtotal * (data.tax_rate || 0)) / 100;
	const total = subtotal + taxAmount;

	return (
		<div className="invoice-preview" style={{ fontSize: 13 }}>
			{/* Header */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					marginBottom: 28,
				}}
			>
				<div>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 10,
							marginBottom: 6,
						}}
					>
						<div
							style={{
								width: 32,
								height: 32,
								background: "var(--navy)",
								borderRadius: 8,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								color: "white",
								fontWeight: 800,
								fontSize: 14,
							}}
						>
							L
						</div>
						<span
							style={{
								fontFamily: "var(--font-display)",
								fontWeight: 700,
								fontSize: 15,
								color: "var(--navy)",
							}}
						>
							{data.business_name || "LedgerFlow"}
						</span>
					</div>
					{data.business_address && (
						<div
							style={{
								fontSize: 11,
								color: "var(--text-secondary)",
								lineHeight: 1.5,
							}}
						>
							{data.business_address.split("\n").map((l, i) => (
								<div key={i}>{l}</div>
							))}
						</div>
					)}
				</div>
				<div style={{ textAlign: "right" }}>
					<div
						style={{
							fontFamily: "var(--font-display)",
							fontWeight: 800,
							fontSize: 22,
							color: "var(--navy)",
							letterSpacing: -0.5,
						}}
					>
						INVOICE
					</div>
					<div
						style={{
							color: "var(--text-secondary)",
							fontSize: 11,
							marginTop: 2,
						}}
					>
						{data.invoice_number || "INV-0001"}
					</div>
				</div>
			</div>

			{/* Billed to + Details */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					marginBottom: 28,
					gap: 20,
				}}
			>
				<div>
					<div
						style={{
							fontSize: 10,
							fontWeight: 700,
							color: "var(--text-muted)",
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							marginBottom: 6,
						}}
					>
						Billed To
					</div>
					<div
						style={{
							fontWeight: 700,
							color: "var(--text-primary)",
							marginBottom: 3,
						}}
					>
						{data.client_name || "Client Name"}
					</div>
					{data.client_email && (
						<div style={{ color: "var(--text-secondary)", fontSize: 11 }}>
							{data.client_email}
						</div>
					)}
					{data.client_address && (
						<div
							style={{
								color: "var(--text-secondary)",
								fontSize: 11,
								marginTop: 2,
								lineHeight: 1.5,
							}}
						>
							{data.client_address.split("\n").map((l, i) => (
								<div key={i}>{l}</div>
							))}
						</div>
					)}
				</div>
				<div style={{ textAlign: "right", fontSize: 11 }}>
					<div
						style={{
							fontSize: 10,
							fontWeight: 700,
							color: "var(--text-muted)",
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							marginBottom: 6,
						}}
					>
						Details
					</div>
					<div style={{ color: "var(--text-secondary)", marginBottom: 2 }}>
						<span style={{ color: "var(--text-muted)" }}>Issue Date: </span>
						{data.issue_date || "—"}
					</div>
					{data.due_date && (
						<div style={{ color: "var(--text-secondary)" }}>
							<span style={{ color: "var(--text-muted)" }}>Due Date: </span>
							{data.due_date}
						</div>
					)}
				</div>
			</div>

			{/* Line items table */}
			<table
				style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}
			>
				<thead>
					<tr
						style={{
							background: "#f8fafc",
							borderTop: "1px solid var(--border)",
							borderBottom: "1px solid var(--border)",
						}}
					>
						{["Item", "Price", "Total"].map((h) => (
							<th
								key={h}
								style={{
									padding: "8px 10px",
									fontSize: 10,
									fontWeight: 700,
									color: "var(--text-muted)",
									textTransform: "uppercase",
									letterSpacing: "0.06em",
									textAlign: h === "Item" ? "left" : "right",
								}}
							>
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data.line_items.length === 0 && (
						<tr>
							<td
								colSpan={3}
								style={{
									padding: "16px 10px",
									color: "var(--text-muted)",
									textAlign: "center",
									fontSize: 12,
								}}
							>
								No items yet
							</td>
						</tr>
					)}
					{data.line_items.map((item) => (
						<tr key={item.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
							<td style={{ padding: "10px 10px" }}>
								<div style={{ fontWeight: 500 }}>{item.description || "—"}</div>
								{item.qty > 1 && (
									<div style={{ fontSize: 11, color: "var(--text-muted)" }}>
										{item.qty} × {fmt(item.rate)}
									</div>
								)}
							</td>
							<td
								style={{
									padding: "10px 10px",
									textAlign: "right",
									color: "var(--text-secondary)",
								}}
							>
								{fmt(item.rate)}
							</td>
							<td
								style={{
									padding: "10px 10px",
									textAlign: "right",
									fontWeight: 600,
								}}
							>
								{fmt(item.amount)}
							</td>
						</tr>
					))}
				</tbody>
			</table>

			{/* Totals */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "flex-end",
					gap: 6,
					paddingRight: 10,
				}}
			>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						width: 200,
						fontSize: 12,
						color: "var(--text-secondary)",
					}}
				>
					<span>Subtotal</span>
					<span>{fmt(subtotal)}</span>
				</div>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						width: 200,
						fontSize: 12,
						color: "var(--text-secondary)",
					}}
				>
					<span>Tax ({data.tax_rate || 0}%)</span>
					<span>{fmt(taxAmount)}</span>
				</div>
				<div
					style={{
						width: 200,
						borderTop: "1.5px solid var(--border)",
						paddingTop: 8,
						marginTop: 2,
					}}
				/>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						width: 200,
					}}
				>
					<span style={{ fontWeight: 700, fontSize: 13 }}>Amount Due</span>
					<span style={{ fontWeight: 800, fontSize: 16, color: "var(--navy)" }}>
						{fmt(total)}
					</span>
				</div>
			</div>

			{/* Notes */}
			{data.notes && (
				<div
					style={{
						marginTop: 24,
						paddingTop: 16,
						borderTop: "1px solid var(--border)",
					}}
				>
					<div
						style={{
							fontSize: 10,
							fontWeight: 700,
							color: "var(--text-muted)",
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							marginBottom: 5,
						}}
					>
						Notes & Terms
					</div>
					<p
						style={{
							fontSize: 12,
							color: "var(--text-secondary)",
							lineHeight: 1.6,
						}}
					>
						{data.notes}
					</p>
				</div>
			)}
		</div>
	);
}
