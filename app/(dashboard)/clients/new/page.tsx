"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, UserPlus } from "lucide-react";
import { createClient } from "@/lib/modules/supabase/client";

export default function NewClientPage() {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [form, setForm] = useState({
		name: "",
		email: "",
		company: "",
		address: "",
		phone: "",
	});

	function update(field: string, value: string) {
		setForm((prev) => ({ ...prev, [field]: value }));
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError("");

		const supabase = createClient();
		const {
			data: { user },
		} = await supabase.auth.getUser();
		if (!user) {
			router.push("/auth/login");
			return;
		}

		const { error: err } = await supabase.from("clients").insert({
			user_id: user.id,
			name: form.name,
			email: form.email,
			company: form.company || null,
			address: form.address || null,
			phone: form.phone || null,
			status: "active",
			total_invoiced: 0,
			invoice_count: 0,
		});

		if (err) {
			setError(err.message);
			setLoading(false);
		} else {
			router.push("/dashboard/clients");
		}
	}

	return (
		<div className="p-8 max-w-xl">
			<Link
				href="/dashboard/clients"
				className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-navy mb-6 transition-colors"
			>
				<ArrowLeft size={14} /> Back to Clients
			</Link>

			<div className="mb-7">
				<h1 className="font-sora text-2xl font-bold text-navy mb-1">
					Add New Client
				</h1>
				<p className="text-slate-500 text-sm">
					Build your client directory for faster invoicing
				</p>
			</div>

			<div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="form-label">Full Name *</label>
							<input
								required
								className="form-input"
								placeholder="Jordan Dalman"
								value={form.name}
								onChange={(e) => update("name", e.target.value)}
							/>
						</div>
						<div>
							<label className="form-label">Email *</label>
							<input
								required
								type="email"
								className="form-input"
								placeholder="jordan@company.com"
								value={form.email}
								onChange={(e) => update("email", e.target.value)}
							/>
						</div>
					</div>

					<div>
						<label className="form-label">Company</label>
						<input
							className="form-input"
							placeholder="Alpha Design Studio"
							value={form.company}
							onChange={(e) => update("company", e.target.value)}
						/>
					</div>

					<div>
						<label className="form-label">Address</label>
						<input
							className="form-input"
							placeholder="123 Main St, City, State ZIP"
							value={form.address}
							onChange={(e) => update("address", e.target.value)}
						/>
					</div>

					<div>
						<label className="form-label">Phone</label>
						<input
							type="tel"
							className="form-input"
							placeholder="+1 (555) 000-0000"
							value={form.phone}
							onChange={(e) => update("phone", e.target.value)}
						/>
					</div>

					{error && (
						<div className="bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg px-3 py-2.5">
							{error}
						</div>
					)}

					<div className="flex gap-3 pt-2">
						<Link
							href="/dashboard/clients"
							className="btn-secondary flex-1 justify-center"
						>
							Cancel
						</Link>
						<button
							type="submit"
							disabled={loading}
							className="btn-primary flex-1 justify-center disabled:opacity-60"
						>
							{loading ? (
								<Loader2 size={15} className="animate-spin" />
							) : (
								<UserPlus size={15} />
							)}
							{loading ? "Saving..." : "Add Client"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
