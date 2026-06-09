// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";
// import { Input } from "@/components/ui/input";
// import { Landmark, Eye, EyeOff } from "lucide-react";
// import { createClient } from "@/lib/modules/supabase/client";

// export default function LoginPage() {
// 	    const router = useRouter();
// 		const [showPassword, setShowPassword] = useState(false);
// 		const [loading, setLoading] = useState(false);
// 		const [error, setError] = useState("");
// 		const [formData, setFormData] = useState({ email: "", password: "" });

// 		async function handleSubmit(e: React.FormEvent) {
// 			e.preventDefault();
// 			setLoading(true);
// 			setError("");

// 			const supabase = createClient();
// 			const { error } = await supabase.auth.signInWithPassword({
// 				email: formData.email,
// 				password: formData.password,
// 			});

// 			if (error) {
// 				setError(error.message);
// 				setLoading(false);
// 			} else {
// 				router.push("/dashboard");
// 				router.refresh();
// 			}
// 		}

// 	return (
// 		<div className="w-full max-w-md">
// 			<div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
// 				<div className="flex justify-center mb-8">
// 					<Link href="/" className="flex items-center gap-2">
// 						<div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center">
// 							<Landmark className="w-6 h-6 text-white" />
// 						</div>
// 						<span className="text-xl font-bold text-slate-900">LedgerFlow</span>
// 					</Link>
// 				</div>

// 				<div className="text-center mb-8">
// 					<h1 className="text-2xl font-bold text-slate-900 mb-2">
// 						Welcome back
// 					</h1>
// 					<p className="text-slate-600 text-sm">
// 						Enter your credentials to access your account
// 					</p>
// 				</div>

// 				<form className="space-y-5" onSubmit={handleSubmit}>
// 					<div>
// 						<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 							Email
// 						</label>
// 						<Input
// 							type="email"
// 							placeholder="name@company.com"
// 							className="h-11"
// 							value={formData.email}
// 							onChange={(e) =>
// 								setFormData({
// 									...formData,
// 									email: e.target.value,
// 								})
// 							}
// 							autoComplete="email"
// 							disabled={loading}
// 						/>
// 					</div>

// 					<div>
// 						<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 							Password
// 						</label>
// 						<div className="relative">
// 							<Input
// 								type={showPassword ? "text" : "password"}
// 								placeholder="Enter your password"
// 								className="h-11 pr-10"
// 								value={formData.password}
// 								onChange={(e) =>
// 									setFormData({
// 										...formData,
// 										password: e.target.value,
// 									})
// 								}
// 								autoComplete="current-password"
// 								disabled={loading}
// 							/>
// 							<button
// 								type="button"
// 								onClick={() => setShowPassword(!showPassword)}
// 								className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
// 							>
// 								{showPassword ? (
// 									<EyeOff className="w-4 h-4" />
// 								) : (
// 									<Eye className="w-4 h-4" />
// 								)}
// 							</button>
// 						</div>
// 					</div>

// 					<div className="flex items-center justify-between">
// 						<label className="flex items-center gap-2">
// 							<input
// 								type="checkbox"
// 								className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-500"
// 							/>
// 							<span className="text-sm text-slate-600">Remember me</span>
// 						</label>
// 						<Link
// 							href="#"
// 							className="text-sm font-medium text-blue-700 hover:text-blue-800"
// 						>
// 							Forgot password?
// 						</Link>
// 					</div>

// 					<Button
// 						type="submit"
// 						disabled={loading}
// 						className="w-full bg-blue-900 hover:bg-blue-950 h-11 rounded-lg font-medium"
// 					>
// 						{loading ? "Signing in..." : "Sign In"}
// 					</Button>
// 				</form>

// 				<div className="mt-8 text-center">
// 					<p className="text-sm text-slate-600">
// 						Don&apos;t have an account?{" "}
// 						<Link
// 							href="/signup"
// 							className="font-medium text-blue-700 hover:text-blue-800"
// 						>
// 							Sign up
// 						</Link>
// 					</p>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Landmark, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/modules/supabase/client";

export default function LoginPage() {
	const router = useRouter();

	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();

		setLoading(true);
		setError("");

		const email = formData.email.trim();

		if (!email) {
			setError("Email is required");
			setLoading(false);
			return;
		}

		if (!email.includes("@")) {
			setError("Please enter a valid email");
			setLoading(false);
			return;
		}

		if (!formData.password) {
			setError("Password is required");
			setLoading(false);
			return;
		}

		try {
			const supabase = createClient();

			const { error } = await supabase.auth.signInWithPassword({
				email,
				password: formData.password,
			});

			if (error) {
				setError(error.message);
				setLoading(false);
				return;
			}

			router.push("/dashboard");
			router.refresh();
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
						Welcome back
					</h1>

					<p className="text-slate-600 text-sm">
						Enter your credentials to access your account
					</p>
				</div>

				<form className="space-y-5" onSubmit={handleSubmit}>
					<div>
						<label className="block text-sm font-medium text-slate-700 mb-1.5">
							Email
						</label>

						<Input
							type="email"
							placeholder="name@company.com"
							className="h-11"
							value={formData.email}
							onChange={(e) =>
								setFormData({
									...formData,
									email: e.target.value,
								})
							}
							autoComplete="email"
							disabled={loading}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-slate-700 mb-1.5">
							Password
						</label>

						<div className="relative">
							<Input
								type={showPassword ? "text" : "password"}
								placeholder="Enter your password"
								className="h-11 pr-10"
								value={formData.password}
								onChange={(e) =>
									setFormData({
										...formData,
										password: e.target.value,
									})
								}
								autoComplete="current-password"
								disabled={loading}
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
					</div>

					<div className="flex items-center justify-between">
						<label className="flex items-center gap-2">
							<input
								type="checkbox"
								className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-500"
							/>

							<span className="text-sm text-slate-600">Remember me</span>
						</label>

						<Link
							href="/forgot-password"
							className="text-sm font-medium text-blue-700 hover:text-blue-800"
						>
							Forgot password?
						</Link>
					</div>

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
						{loading ? "Signing in..." : "Sign In"}
					</Button>
				</form>

				<div className="mt-8 text-center">
					<p className="text-sm text-slate-600">
						Don&apos;t have an account?{" "}
						<Link
							href="/signup"
							className="font-medium text-blue-700 hover:text-blue-800"
						>
							Sign up
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}