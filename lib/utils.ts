// import { clsx, type ClassValue } from "clsx";
// import { twMerge } from "tailwind-merge";

// export function cn(...inputs: ClassValue[]) {
// 	return twMerge(clsx(inputs));
// }

// export function formatCurrency(amount: number): string {
// 	return new Intl.NumberFormat("en-US", {
// 		style: "currency",
// 		currency: "USD",
// 		minimumFractionDigits: 2,
// 	}).format(amount);
// }

// export function formatDate(dateString: string): string {
// 	return new Intl.DateTimeFormat("en-US", {
// 		month: "short",
// 		day: "numeric",
// 		year: "numeric",
// 	}).format(new Date(dateString));
// }

// export function getInitials(name: string): string {
// 	return name
// 		.split(" ")
// 		.map((word) => word[0])
// 		.join("")
// 		.toUpperCase()
// 		.slice(0, 2);
// }

// export function generateInvoiceNumber(count: number): string {
// 	const num = String(count + 1).padStart(4, "0");
// 	return `INV-${new Date().getFullYear()}-${num}`;
// }

// export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";
// export type ClientStatus =
// 	| "active"
// 	| "vip"
// 	| "pending"
// 	| "archived"
// 	| "late_payment";

// export const statusConfig: Record<
// 	string,
// 	{ label: string; className: string }
// > = {
// 	paid: { label: "Paid", className: "badge badge-paid" },
// 	sent: { label: "Sent", className: "badge badge-sent" },
// 	overdue: { label: "Overdue", className: "badge badge-overdue" },
// 	draft: { label: "Draft", className: "badge badge-draft" },
// 	active: { label: "Active", className: "badge badge-active" },
// 	vip: { label: "VIP Client", className: "badge badge-vip" },
// 	pending: { label: "Pending", className: "badge badge-pending" },
// 	archived: { label: "Archived", className: "badge badge-draft" },
// 	late_payment: { label: "Late Payment", className: "badge badge-late" },
// };

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 2,
	}).format(amount);
}

export function formatDate(dateString: string): string {
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(new Date(dateString));
}

export function getInitials(name: string): string {
	return name
		.split(" ")
		.map((word) => word[0])
		.join("")
		.toUpperCase()
		.slice(0, 2);
}

export function generateInvoiceNumber(count: number): string {
	const num = String(count + 1).padStart(4, "0");
	return `INV-${new Date().getFullYear()}-${num}`;
}

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";
export type ClientStatus =
	| "active"
	| "vip"
	| "pending"
	| "archived"
	| "late_payment";

export const statusConfig: Record<
	string,
	{ label: string; className: string }
> = {
	paid: { label: "Paid", className: "badge badge-paid" },
	sent: { label: "Sent", className: "badge badge-sent" },
	overdue: { label: "Overdue", className: "badge badge-overdue" },
	draft: { label: "Draft", className: "badge badge-draft" },
	active: { label: "Active", className: "badge badge-active" },
	vip: { label: "VIP Client", className: "badge badge-vip" },
	pending: { label: "Pending", className: "badge badge-pending" },
	archived: { label: "Archived", className: "badge badge-draft" },
	late_payment: { label: "Late Payment", className: "badge badge-late" },
};