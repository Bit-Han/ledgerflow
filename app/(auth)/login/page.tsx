"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { createClient } from "@/lib/modules/supabase/client";

export default function LoginPage() {
	const router = useRouter();
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [formData, setFormData] = useState({ email: "", password: "" });

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError("");

		const supabase = createClient();
		const { error } = await supabase.auth.signInWithPassword({
			email: formData.email,
			password: formData.password,
		});

		if (error) {
			setError(error.message);
			setLoading(false);
		} else {
			router.push("/dashboard");
			router.refresh();
		}
	}

	return (
		<div className="w-full max-w-md">
			<div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8">
				<div className="mb-7">
					<h1 className="font-sora text-2xl font-bold text-navy mb-1">
						Welcome back
					</h1>
					<p className="text-slate-500 text-sm">
						Sign in to your LedgerFlow account
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label htmlFor="email" className="form-label">
							Email address
						</label>
						<input
							id="email"
							type="email"
							required
							autoComplete="email"
							className="form-input"
							placeholder="you@company.com"
							value={formData.email}
							onChange={(e) =>
								setFormData({ ...formData, email: e.target.value })
							}
						/>
					</div>

					<div>
						<div className="flex items-center justify-between mb-1.5">
							<label htmlFor="password" className="form-label mb-0!">
								Password
							</label>
							<a
								href="#"
								className="text-xs text-blue-600 hover:underline font-medium"
							>
								Forgot password?
							</a>
						</div>
						<div className="relative">
							<input
								id="password"
								type={showPassword ? "text" : "password"}
								required
								autoComplete="current-password"
								className="form-input pr-10"
								placeholder="••••••••"
								value={formData.password}
								onChange={(e) =>
									setFormData({ ...formData, password: e.target.value })
								}
							/>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
							>
								{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
							</button>
						</div>
					</div>

					{error && (
						<div className="bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg px-3 py-2.5">
							{error}
						</div>
					)}

					<button
						type="submit"
						disabled={loading}
						className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
					>
						{loading ? (
							<>
								<Loader2 size={16} className="animate-spin" /> Signing in...
							</>
						) : (
							"Sign In"
						)}
					</button>
				</form>

				<p className="text-center text-sm text-slate-500 mt-6">
					Don&apos;t have an account?{" "}
					<Link
						href="/auth/signup"
						className="text-blue-600 font-semibold hover:underline"
					>
						Create one
					</Link>
				</p>
			</div>
		</div>
	);
}
