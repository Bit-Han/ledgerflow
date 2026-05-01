"use client";

import { useState } from "react";
import { Loader2, Save, Shield, Bell, CreditCard } from "lucide-react";
import { createClient } from "@/lib/modules/supabase/client";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/lib/types/database";

interface SettingsFormProps {
	user: User;
	profile: Profile | null;
}

export default function SettingsForm({ user, profile }: SettingsFormProps) {
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState(false);
	const [form, setForm] = useState({
		full_name: profile?.full_name ?? "",
		company_name: profile?.company_name ?? "",
		tax_id: profile?.tax_id ?? "",
		address: profile?.address ?? "",
	});

	function update(field: string, value: string) {
		setForm((prev) => ({ ...prev, [field]: value }));
		setSaved(false);
	}

	async function handleSave(e: React.FormEvent) {
		e.preventDefault();
		setSaving(true);
		const supabase = createClient();
		await supabase
			.from("profiles")
			.update(form as Partial<Profile>)
			.eq("id", user.id);
		setSaving(false);
		setSaved(true);
		setTimeout(() => setSaved(false), 3000);
	}

	const tabs = [
		{ label: "Profile", icon: Shield, active: true },
		{ label: "Notifications", icon: Bell, active: false },
		{ label: "Billing", icon: CreditCard, active: false },
	];

	return (
		<div>
			{/* Tabs */}
			<div className="flex gap-1 mb-6 border-b border-slate-200">
				{tabs.map(({ label, icon: Icon, active }) => (
					<button
						key={label}
						className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
							active
								? "border-navy text-navy"
								: "border-transparent text-slate-400 hover:text-slate-600"
						}`}
					>
						<Icon size={14} /> {label}
					</button>
				))}
			</div>

			<form onSubmit={handleSave} className="space-y-5">
				{/* Account */}
				<div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
					<h2 className="font-sora font-semibold text-navy mb-4">
						Account Information
					</h2>
					<div className="space-y-4">
						<div>
							<label className="form-label">Email address</label>
							<input
								type="email"
								className="form-input bg-slate-50 text-slate-500 cursor-not-allowed"
								value={user.email ?? ""}
								readOnly
							/>
							<p className="text-xs text-slate-400 mt-1">
								Email cannot be changed here
							</p>
						</div>
						<div>
							<label className="form-label">Full Name</label>
							<input
								className="form-input"
								value={form.full_name}
								onChange={(e) => update("full_name", e.target.value)}
								placeholder="Your full name"
							/>
						</div>
					</div>
				</div>

				{/* Business Details */}
				<div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
					<h2 className="font-sora font-semibold text-navy mb-4">
						Business Details
					</h2>
					<div className="space-y-4">
						<div>
							<label className="form-label">Company Name</label>
							<input
								className="form-input"
								value={form.company_name}
								onChange={(e) => update("company_name", e.target.value)}
								placeholder="Your company name"
							/>
						</div>
						<div>
							<label className="form-label">Tax ID / VAT Number</label>
							<input
								className="form-input"
								value={form.tax_id}
								onChange={(e) => update("tax_id", e.target.value)}
								placeholder="Optional"
							/>
						</div>
						<div>
							<label className="form-label">Business Address</label>
							<textarea
								className="form-input resize-none"
								rows={2}
								value={form.address}
								onChange={(e) => update("address", e.target.value)}
								placeholder="123 Main St, City, State, ZIP"
							/>
						</div>
					</div>
				</div>

				{/* Plan */}
				<div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="font-sora font-semibold text-navy mb-0.5">
								Current Plan
							</h2>
							<p className="text-sm text-slate-500 capitalize">
								{profile?.plan ?? "free"} —{" "}
								{profile?.plan === "free"
									? "Up to 5 invoices/month"
									: "Unlimited invoices"}
							</p>
						</div>
						<button type="button" className="btn-primary text-xs px-4 py-2">
							Upgrade Plan
						</button>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<button
						type="submit"
						disabled={saving}
						className="btn-primary gap-2 disabled:opacity-60"
					>
						{saving ? (
							<Loader2 size={14} className="animate-spin" />
						) : (
							<Save size={14} />
						)}
						{saving ? "Saving..." : "Save Changes"}
					</button>
					{saved && (
						<span className="text-sm text-emerald-600 font-medium">
							✓ Changes saved
						</span>
					)}
				</div>
			</form>
		</div>
	);
}
