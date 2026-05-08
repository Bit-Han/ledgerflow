"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Landmark, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/modules/supabase/client";

export default function SignupPage() {
	const router = useRouter();

	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const [formData, setFormData] = useState({
		full_name: "",
		email: "",
		password: "",
		company_name: "",
		agreedToTerms: false,
	});

	const password = formData.password;

	const hasUppercase = /[A-Z]/.test(password);
	const hasNumber = /[0-9]/.test(password);
	const hasSymbol = /[^A-Za-z0-9]/.test(password);

	const passwordStrength =
		password.length === 0
			? 0
			: password.length < 8
				? 1
				: password.length >= 8 && hasUppercase && hasNumber && hasSymbol
					? 3
					: 2;

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();

		setLoading(true);
		setError("");

		if (!formData.full_name.trim()) {
			setError("Please enter your full name");
			setLoading(false);
			return;
		}

		if (!formData.email.includes("@")) {
			setError("Please enter a valid email");
			setLoading(false);
			return;
		}

		if (formData.password.length < 8 || !hasNumber || !hasSymbol) {
			setError(
				"Password must be at least 8 characters and include a number and symbol",
			);
			setLoading(false);
			return;
		}

		if (!formData.agreedToTerms) {
			setError("You must agree to the Terms and Privacy Policy");
			setLoading(false);
			return;
		}

		try {
			const supabase = createClient();

			const { data, error } = await supabase.auth.signUp({
				email: formData.email,
				password: formData.password,
				options: {
					data: {
						full_name: formData.full_name,
						company_name: formData.company_name,
					},
				},
			});

			if (error) {
				setError(error.message);
				setLoading(false);
				return;
			}

			if (data.user) {
				router.push("/login?message=Check your email to verify your account");
			}
		} catch {
			setError("Something went wrong. Please try again.");
			setLoading(false);
		}
	}

	return (
		<div className="w-full max-w-md">
			<div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
				<div className="flex justify-center mb-8">
					<Link href="/" className="flex items-center gap-2">
						<div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center">
							<Landmark className="w-6 h-6 text-white" />
						</div>

						<span className="text-xl font-bold text-slate-900">LedgerFlow</span>
					</Link>
				</div>

				<div className="text-center mb-8">
					<h1 className="text-2xl font-bold text-slate-900 mb-2">
						Create your account
					</h1>

					<p className="text-slate-600 text-sm">
						Start your 14-day free trial, no credit card required
					</p>
				</div>

				<form className="space-y-5" onSubmit={handleSubmit}>
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-slate-700 mb-1.5">
								First Name
							</label>

							<Input
								placeholder="John"
								className="h-11"
								value={formData.full_name.split(" ")[0] || ""}
								onChange={(e) =>
									setFormData({
										...formData,
										full_name: `${e.target.value} ${formData.full_name
											.split(" ")
											.slice(1)
											.join(" ")}`.trim(),
									})
								}
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-slate-700 mb-1.5">
								Last Name
							</label>

							<Input
								placeholder="Doe"
								className="h-11"
								value={formData.full_name.split(" ")[1] || ""}
								onChange={(e) =>
									setFormData({
										...formData,
										full_name: `${formData.full_name.split(" ")[0] || ""} ${
											e.target.value
										}`.trim(),
									})
								}
							/>
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-slate-700 mb-1.5">
							Work Email
						</label>

						<Input
							type="email"
							placeholder="john@company.com"
							className="h-11"
							value={formData.email}
							onChange={(e) =>
								setFormData({
									...formData,
									email: e.target.value,
								})
							}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-slate-700 mb-1.5">
							Company Name
						</label>

						<Input
							placeholder="Acme Inc."
							className="h-11"
							value={formData.company_name}
							onChange={(e) =>
								setFormData({
									...formData,
									company_name: e.target.value,
								})
							}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-slate-700 mb-1.5">
							Password
						</label>

						<div className="relative">
							<Input
								type={showPassword ? "text" : "password"}
								placeholder="Create a strong password"
								className="h-11 pr-10"
								value={formData.password}
								onChange={(e) =>
									setFormData({
										...formData,
										password: e.target.value,
									})
								}
							/>

							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
							>
								{showPassword ? (
									<EyeOff className="w-4 h-4" />
								) : (
									<Eye className="w-4 h-4" />
								)}
							</button>
						</div>

						<div className="mt-2 flex gap-1">
							<div
								className={`h-1 flex-1 rounded-full transition-colors ${
									passwordStrength >= 1 ? "bg-red-400" : "bg-slate-200"
								}`}
							/>

							<div
								className={`h-1 flex-1 rounded-full transition-colors ${
									passwordStrength >= 2 ? "bg-yellow-400" : "bg-slate-200"
								}`}
							/>

							<div
								className={`h-1 flex-1 rounded-full transition-colors ${
									passwordStrength >= 3 ? "bg-green-400" : "bg-slate-200"
								}`}
							/>
						</div>

						<p className="mt-1 text-xs text-slate-500">
							{passwordStrength === 1 && "Weak password"}
							{passwordStrength === 2 && "Medium strength password"}
							{passwordStrength === 3 && "Strong password"}
						</p>

						<p className="mt-1.5 text-xs text-slate-500">
							Must be at least 8 characters with a number and symbol
						</p>
					</div>

					<label className="flex items-start gap-2">
						<input
							type="checkbox"
							checked={formData.agreedToTerms}
							onChange={(e) =>
								setFormData({
									...formData,
									agreedToTerms: e.target.checked,
								})
							}
							className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-500"
						/>

						<span className="text-sm text-slate-600">
							I agree to the{" "}
							<Link href="#" className="text-blue-700 hover:underline">
								Terms of Service
							</Link>{" "}
							and{" "}
							<Link href="#" className="text-blue-700 hover:underline">
								Privacy Policy
							</Link>
						</span>
					</label>

					{error && (
						<div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-3">
							{error}
						</div>
					)}

					<Button
						type="submit"
						disabled={loading}
						className="w-full bg-blue-900 hover:bg-blue-950 h-11 rounded-lg font-medium"
					>
						{loading ? "Creating account..." : "Create Account"}
					</Button>
				</form>

				<div className="mt-8 text-center">
					<p className="text-sm text-slate-600">
						Already have an account?{" "}
						<Link
							href="/login"
							className="font-medium text-blue-700 hover:text-blue-800"
						>
							Sign in
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}