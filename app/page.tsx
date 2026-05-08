

// import Link from "next/link";
// import {
// 	FileText,
// 	Users,
// 	BarChart2,
// 	Zap,
// 	CheckCircle,
// 	ArrowRight,
// 	ChevronRight,
// 	Globe,
// } from "lucide-react";

// export default function LandingPage() {
// 	return (
// 		<div className="min-h-screen bg-white font-sans">
// 			{/* ── NAV ── */}
// 			<header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
// 				<div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
// 					<div className="flex items-center gap-2">
// 						<div className="w-7 h-7 rounded-md bg-navy flex items-center justify-center">
// 							<FileText size={14} className="text-white" />
// 						</div>
// 						<span className="font-sora font-bold text-navy text-sm tracking-tight">
// 							LedgerFlow
// 						</span>
// 					</div>

// 					<nav className="hidden md:flex items-center gap-8">
// 						{["Features", "Solutions", "Pricing", "Resources"].map((item) => (
// 							<a
// 								key={item}
// 								href={`#${item.toLowerCase()}`}
// 								className="text-sm text-slate-500 hover:text-navy transition-colors"
// 							>
// 								{item}
// 							</a>
// 						))}
// 					</nav>

// 					<div className="flex items-center gap-3">
// 						<Link
// 							href="/auth/login"
// 							className="text-sm font-medium text-slate-600 hover:text-navy transition-colors"
// 						>
// 							Login
// 						</Link>
// 						<Link href="/auth/signup" className="btn-primary text-xs px-4 py-2">
// 							Get Started
// 						</Link>
// 					</div>
// 				</div>
// 			</header>

// 			{/* ── HERO ── */}
// 			<section className="pt-32 pb-20 px-6 bg-linear-to-b from-slate-50 to-white">
// 				<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
// 					<div>
// 						<div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 border border-blue-100">
// 							<span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
// 							NEW V2.0 AVAILABLE
// 						</div>
// 						<h1 className="font-sora text-5xl font-extrabold text-navy leading-tight mb-5">
// 							Precision Billing
// 							<br />
// 							for Professionals.
// 						</h1>
// 						<p className="text-slate-500 text-base leading-relaxed mb-8 max-w-md">
// 							Streamline your invoicing process with LedgerFlow's architectural
// 							precision. Built for businesses, freelancers, and individuals.
// 						</p>
// 						<div className="flex items-center gap-3">
// 							<Link
// 								href="/auth/signup"
// 								className="btn-primary px-6 py-3 text-sm"
// 							>
// 								Get Started for Free
// 							</Link>
// 							<button className="btn-secondary px-6 py-3 text-sm">
// 								Watch Demo
// 							</button>
// 						</div>
// 					</div>

// 					{/* Mock preview card */}
// 					<div className="relative hidden md:block">
// 						<div className="bg-navy rounded-2xl p-1 shadow-2xl shadow-navy/30 rotate-1">
// 							<div className="bg-[#0d1a30] rounded-xl p-6 text-white">
// 								<div className="flex items-center gap-2 mb-4">
// 									<div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center">
// 										<FileText size={10} className="text-white" />
// 									</div>
// 									<span className="text-xs font-bold tracking-wide">
// 										LedgerFlow
// 									</span>
// 								</div>
// 								<div className="space-y-2">
// 									{[
// 										{
// 											label: "TechCorp Solutions",
// 											amount: "$12,400",
// 											status: "Paid",
// 											color: "bg-emerald-500",
// 										},
// 										{
// 											label: "Global Logistics",
// 											amount: "$3,150",
// 											status: "Pending",
// 											color: "bg-amber-500",
// 										},
// 										{
// 											label: "Apex Systems",
// 											amount: "$8,420",
// 											status: "Overdue",
// 											color: "bg-red-500",
// 										},
// 									].map((row) => (
// 										<div
// 											key={row.label}
// 											className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2"
// 										>
// 											<span className="text-xs text-slate-300">
// 												{row.label}
// 											</span>
// 											<div className="flex items-center gap-2">
// 												<span className="text-xs font-bold">{row.amount}</span>
// 												<span
// 													className={`text-[10px] px-2 py-0.5 rounded-full ${row.color}/20 text-white`}
// 												>
// 													{row.status}
// 												</span>
// 											</div>
// 										</div>
// 									))}
// 								</div>
// 							</div>
// 						</div>
// 						{/* Revenue badge */}
// 						<div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3">
// 							<div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
// 								<BarChart2 size={16} className="text-emerald-600" />
// 							</div>
// 							<div>
// 								<p className="text-[10px] text-slate-400 uppercase tracking-wider">
// 									Revenue this week
// 								</p>
// 								<p className="text-sm font-bold font-sora text-navy">
// 									$12,480.00
// 								</p>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* ── TRUST BAR ── */}
// 			<section className="py-10 border-y border-slate-100">
// 				<div className="max-w-4xl mx-auto px-6">
// 					<p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
// 						Trusted by modern industry leaders
// 					</p>
// 					<div className="flex items-center justify-center gap-10 flex-wrap">
// 						{["VOLTA", "STRATA", "QUANTUM", "EQUITY", "NEXUS"].map((brand) => (
// 							<span
// 								key={brand}
// 								className="text-sm font-bold font-sora tracking-widest text-slate-300"
// 							>
// 								{brand}
// 							</span>
// 						))}
// 					</div>
// 				</div>
// 			</section>

// 			{/* ── FEATURES ── */}
// 			<section id="features" className="py-24 px-6">
// 				<div className="max-w-6xl mx-auto">
// 					<div className="max-w-xl mb-14">
// 						<h2 className="font-sora text-3xl font-bold text-navy mb-3">
// 							Built for precision.
// 							<br />
// 							Designed for ease.
// 						</h2>
// 						<p className="text-slate-500 text-sm leading-relaxed">
// 							We removed the complexity of invoicing, leaving you with a clean,
// 							powerful interface that works as hard as you do.
// 						</p>
// 						<a
// 							href="#"
// 							className="inline-flex items-center gap-1 text-sm text-blue-600 font-medium mt-3 hover:gap-2 transition-all"
// 						>
// 							Explore all features <ChevronRight size={14} />
// 						</a>
// 					</div>

// 					<div className="grid md:grid-cols-3 gap-6">
// 						{[
// 							{
// 								icon: FileText,
// 								title: "Real-time Invoice Builder",
// 								desc: "See your invoice come to life as you type. Our architectural preview ensures your branding looks perfect every time.",
// 								color: "bg-blue-50 text-blue-600",
// 							},
// 							{
// 								icon: Users,
// 								title: "Client Management",
// 								desc: "Keep your client profiles organized. Automated reminders and history tracking keep your relationships professional.",
// 								color: "bg-violet-50 text-violet-600",
// 							},
// 							{
// 								icon: BarChart2,
// 								title: "Financial Analytics",
// 								desc: "Visualize your growth with editorial-grade reporting. Monitor cash flow, overdue accounts, and seasonal trends instantly.",
// 								color: "bg-emerald-50 text-emerald-600",
// 							},
// 						].map((feat) => (
// 							<div
// 								key={feat.title}
// 								className="stat-card hover:shadow-card-md transition-shadow"
// 							>
// 								<div
// 									className={`w-10 h-10 rounded-xl ${feat.color} flex items-center justify-center mb-4`}
// 								>
// 									<feat.icon size={18} />
// 								</div>
// 								<h3 className="font-sora font-semibold text-navy text-base mb-2">
// 									{feat.title}
// 								</h3>
// 								<p className="text-slate-500 text-sm leading-relaxed">
// 									{feat.desc}
// 								</p>
// 							</div>
// 						))}
// 					</div>
// 				</div>
// 			</section>

// 			{/* ── HOW IT WORKS ── */}
// 			<section className="py-20 px-6 bg-slate-50">
// 				<div className="max-w-4xl mx-auto text-center mb-14">
// 					<h2 className="font-sora text-3xl font-bold text-navy mb-2">
// 						Three steps to seamless billing
// 					</h2>
// 					<p className="text-slate-500 text-sm">
// 						Get started in minutes, not hours.
// 					</p>
// 				</div>
// 				<div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
// 					{[
// 						{
// 							step: "01",
// 							title: "Connect your brand",
// 							desc: "Upload your logo, set your colors, and define your payment terms once.",
// 						},
// 						{
// 							step: "02",
// 							title: "Draft and Send",
// 							desc: "Add line items with one-click presets and send via secure link or PDF.",
// 						},
// 						{
// 							step: "03",
// 							title: "Get Paid Fast",
// 							desc: "Enable integrated payments so your clients can pay directly from the invoice.",
// 						},
// 					].map((step) => (
// 						<div key={step.step} className="text-center">
// 							<div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold font-sora mx-auto mb-4">
// 								{step.step}
// 							</div>
// 							<h3 className="font-sora font-semibold text-navy mb-2 text-sm">
// 								{step.title}
// 							</h3>
// 							<p className="text-slate-500 text-xs leading-relaxed">
// 								{step.desc}
// 							</p>
// 						</div>
// 					))}
// 				</div>
// 			</section>

// 			{/* ── PRICING ── */}
// 			<section id="pricing" className="py-24 px-6">
// 				<div className="max-w-5xl mx-auto">
// 					<div className="text-center mb-14">
// 						<h2 className="font-sora text-3xl font-bold text-navy mb-2">
// 							Transparent Pricing
// 						</h2>
// 						<p className="text-slate-500 text-sm">
// 							Choose the plan that fits your professional needs.
// 						</p>
// 					</div>

// 					<div className="grid md:grid-cols-3 gap-6 items-start">
// 						{/* Free */}
// 						<div className="stat-card">
// 							<p className="text-sm font-semibold text-slate-600 mb-1">Free</p>
// 							<p className="font-sora text-3xl font-extrabold text-navy mb-1">
// 								$0
// 								<span className="text-base font-normal text-slate-400">
// 									/mo
// 								</span>
// 							</p>
// 							<ul className="space-y-2 mt-6 mb-8">
// 								{[
// 									"Up to 5 invoices/mo",
// 									"Basic Templates",
// 									"Client Directory",
// 								].map((f) => (
// 									<li
// 										key={f}
// 										className="flex items-center gap-2 text-sm text-slate-600"
// 									>
// 										<CheckCircle
// 											size={14}
// 											className="text-emerald-500 shrink-0"
// 										/>{" "}
// 										{f}
// 									</li>
// 								))}
// 							</ul>
// 							<Link
// 								href="/auth/signup"
// 								className="btn-secondary w-full justify-center"
// 							>
// 								Start Free
// 							</Link>
// 						</div>

// 						{/* Pro — highlighted */}
// 						<div className="bg-navy text-white rounded-xl p-6 relative shadow-lg shadow-navy/30 -mt-2">
// 							<span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-navy text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
// 								Most Popular
// 							</span>
// 							<p className="text-sm font-semibold text-slate-300 mb-1">Pro</p>
// 							<p className="font-sora text-3xl font-extrabold mb-1">
// 								$19
// 								<span className="text-base font-normal text-slate-400">
// 									/mo
// 								</span>
// 							</p>
// 							<ul className="space-y-2 mt-6 mb-8">
// 								{[
// 									"Unlimited Invoices",
// 									"Custom Branding",
// 									"Payment Integration",
// 									"Multi-currency Support",
// 								].map((f) => (
// 									<li
// 										key={f}
// 										className="flex items-center gap-2 text-sm text-slate-200"
// 									>
// 										<CheckCircle
// 											size={14}
// 											className="text-emerald-400 shrink-0"
// 										/>{" "}
// 										{f}
// 									</li>
// 								))}
// 							</ul>
// 							<Link
// 								href="/auth/signup"
// 								className="w-full flex items-center justify-center gap-2 bg-white text-navy font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
// 							>
// 								Go Pro
// 							</Link>
// 						</div>

// 						{/* Enterprise */}
// 						<div className="stat-card">
// 							<p className="text-sm font-semibold text-slate-600 mb-1">
// 								Enterprise
// 							</p>
// 							<p className="font-sora text-3xl font-extrabold text-navy mb-1">
// 								$49
// 								<span className="text-base font-normal text-slate-400">
// 									/mo
// 								</span>
// 							</p>
// 							<ul className="space-y-2 mt-6 mb-8">
// 								{[
// 									"All Pro Features",
// 									"API Access",
// 									"Team Collaboration",
// 									"Priority Support",
// 								].map((f) => (
// 									<li
// 										key={f}
// 										className="flex items-center gap-2 text-sm text-slate-600"
// 									>
// 										<CheckCircle
// 											size={14}
// 											className="text-emerald-500 shrink-0"
// 										/>{" "}
// 										{f}
// 									</li>
// 								))}
// 							</ul>
// 							<button className="btn-secondary w-full justify-center">
// 								Contact Sales
// 							</button>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* ── CTA ── */}
// 			<section className="py-20 px-6">
// 				<div className="max-w-3xl mx-auto bg-navy rounded-2xl px-12 py-16 text-center text-white">
// 					<h2 className="font-sora text-3xl font-extrabold mb-4">
// 						Ready to streamline
// 						<br />
// 						your billing?
// 					</h2>
// 					<p className="text-slate-300 text-sm mb-8 max-w-md mx-auto">
// 						Join over 10,000 professionals who use LedgerFlow to reclaim their
// 						time and get paid faster.
// 					</p>
// 					<div className="flex items-center justify-center gap-3 flex-wrap">
// 						<Link
// 							href="/auth/signup"
// 							className="bg-white text-navy font-semibold text-sm px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors inline-flex items-center gap-2"
// 						>
// 							Get Started for Free <ArrowRight size={14} />
// 						</Link>
// 						<button className="border border-white/30 text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
// 							Talk to an Expert
// 						</button>
// 					</div>
// 				</div>
// 			</section>

// 			{/* ── FOOTER ── */}
// 			<footer className="border-t border-slate-100 py-8 px-6">
// 				<div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
// 					<span className="font-sora font-bold text-navy text-sm">
// 						LedgerFlow
// 					</span>
// 					<div className="flex items-center gap-6 text-xs text-slate-400">
// 						<a href="#">Privacy Policy</a>
// 						<a href="#">Terms of Service</a>
// 						<a href="#">Security</a>
// 						<a href="#">Contact Sales</a>
// 						<a href="#">API Docs</a>
// 					</div>
// 					<div className="flex items-center gap-2 text-xs text-slate-400">
// 						<Globe size={12} />
// 						<span>© 2024 LedgerFlow Inc. All rights reserved.</span>
// 					</div>
// 				</div>
// 			</footer>
// 		</div>
// 	);
// }

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Landmark,
	Check,
	ArrowRight,
	Play,
	FileText,
	Users,
	BarChart3,
	Zap,
	Shield,
	Globe,
} from "lucide-react";

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-white">
			{/* Navbar */}
			<nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
				<div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
					<Link href="/" className="flex items-center gap-2">
						<div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
							<Landmark className="w-5 h-5 text-white" />
						</div>
						<span className="text-xl font-bold text-slate-900">LedgerFlow</span>
					</Link>

					<div className="hidden md:flex items-center gap-8">
						<Link
							href="#features"
							className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
						>
							Features
						</Link>
						<Link
							href="#solutions"
							className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
						>
							Solutions
						</Link>
						<Link
							href="#pricing"
							className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
						>
							Pricing
						</Link>
						<Link
							href="#resources"
							className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
						>
							Resources
						</Link>
					</div>

					<div className="flex items-center gap-4">
						<Link
							href="/login"
							className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
						>
							Login
						</Link>
						<Link href="/signup">
							<Button className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg px-4 py-2 text-sm font-medium">
								Get Started
							</Button>
						</Link>
					</div>
				</div>
			</nav>

			{/* Hero Section */}
			<section className="relative pt-20 pb-24 overflow-hidden">
				<div className="max-w-7xl mx-auto px-6">
					<div className="grid lg:grid-cols-2 gap-12 items-center">
						<div>
							<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6">
								<span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
								New v2.0 Available
							</div>
							<h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
								Precision Billing
								<br />
								for Professionals.
							</h1>
							<p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
								Streamline your invoicing process with LedgerFlow&apos;s
								architectural precision. Built for businesses, freelancers, and
								individuals.
							</p>
							<div className="flex items-center gap-4">
								<Link href="/signup">
									<Button className="bg-blue-900 hover:bg-blue-950 text-white h-12 px-6 rounded-lg font-medium">
										Get Started for Free
									</Button>
								</Link>
								<Button
									variant="outline"
									className="h-12 px-6 rounded-lg font-medium border-slate-300"
								>
									<Play className="w-4 h-4 mr-2" />
									Watch Demo
								</Button>
							</div>
						</div>

						<div className="relative">
							<div className="relative bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800">
								<div className="p-6">
									<div className="flex items-center gap-2 mb-6">
										<div className="w-3 h-3 rounded-full bg-red-500" />
										<div className="w-3 h-3 rounded-full bg-yellow-500" />
										<div className="w-3 h-3 rounded-full bg-green-500" />
									</div>
									<div className="space-y-4">
										<div className="h-3 bg-slate-700 rounded w-3/4" />
										<div className="h-3 bg-slate-700 rounded w-1/2" />
										<div className="grid grid-cols-3 gap-4 mt-6">
											<div className="h-20 bg-slate-800 rounded-lg" />
											<div className="h-20 bg-slate-800 rounded-lg" />
											<div className="h-20 bg-slate-800 rounded-lg" />
										</div>
										<div className="h-32 bg-slate-800 rounded-lg mt-4" />
									</div>
								</div>
							</div>
							<div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-slate-100">
								<div className="flex items-center gap-3">
									<div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
										<BarChart3 className="w-5 h-5 text-blue-700" />
									</div>
									<div>
										<p className="text-xs text-slate-500 font-medium uppercase">
											Revenue This Week
										</p>
										<p className="text-lg font-bold text-slate-900">
											$12,480.00
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Trusted By */}
			<section className="py-12 border-y border-slate-100 bg-slate-50/50">
				<div className="max-w-7xl mx-auto px-6">
					<p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
						Trusted by Modern Industry Leaders
					</p>
					<div className="flex items-center justify-center gap-12 flex-wrap">
						{["VOLTA", "STRATA", "QUANTUM", "EQUITY", "NEXUS"].map((name) => (
							<span
								key={name}
								className="text-lg font-bold text-slate-300 tracking-wider"
							>
								{name}
							</span>
						))}
					</div>
				</div>
			</section>

			{/* Features */}
			<section id="features" className="py-24">
				<div className="max-w-7xl mx-auto px-6">
					<div className="flex items-end justify-between mb-12">
						<div>
							<h2 className="text-3xl font-bold text-slate-900 mb-4">
								Built for precision. Designed for ease.
							</h2>
							<p className="text-slate-600 max-w-xl">
								We removed the complexity of invoicing, leaving you with a
								clean, powerful interface that works as hard as you do.
							</p>
						</div>
						<Link
							href="#"
							className="hidden md:flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
						>
							Explore all features <ArrowRight className="w-4 h-4" />
						</Link>
					</div>

					<div className="grid md:grid-cols-3 gap-8">
						<div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
							<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
								<FileText className="w-6 h-6 text-blue-700" />
							</div>
							<h3 className="text-lg font-semibold text-slate-900 mb-3">
								Real-time Invoice Builder
							</h3>
							<p className="text-slate-600 text-sm leading-relaxed">
								See your invoice come to life as you type. Our architectural
								preview ensures your branding looks perfect every time.
							</p>
						</div>
						<div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
							<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
								<Users className="w-6 h-6 text-blue-700" />
							</div>
							<h3 className="text-lg font-semibold text-slate-900 mb-3">
								Client Management
							</h3>
							<p className="text-slate-600 text-sm leading-relaxed">
								Keep your client profiles organized. Automated reminders and
								history tracking keep your relationships professional.
							</p>
						</div>
						<div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
							<div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
								<BarChart3 className="w-6 h-6 text-blue-700" />
							</div>
							<h3 className="text-lg font-semibold text-slate-900 mb-3">
								Financial Analytics
							</h3>
							<p className="text-slate-600 text-sm leading-relaxed">
								Visualize your growth with editorial-grade reporting. Monitor
								cash flow, overdue accounts, and seasonal trends instantly.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Steps */}
			<section className="py-24 bg-slate-50">
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold text-slate-900 mb-4">
							Three steps to seamless billing
						</h2>
						<p className="text-slate-600">Get started in minutes, not hours.</p>
					</div>

					<div className="grid md:grid-cols-3 gap-12">
						{[
							{
								step: "01",
								title: "Connect your brand",
								desc: "Upload your logo, set your colors, and define your payment terms once.",
							},
							{
								step: "02",
								title: "Draft and Send",
								desc: "Add line items with one-click presets and send via secure link or PDF.",
							},
							{
								step: "03",
								title: "Get Paid Fast",
								desc: "Enable integrated payments so your clients can pay directly from the invoice.",
							},
						].map((item) => (
							<div key={item.step} className="relative">
								<span className="text-5xl font-bold text-slate-200 absolute -top-8 left-0">
									{item.step}
								</span>
								<div className="pt-8">
									<h3 className="text-lg font-semibold text-slate-900 mb-3">
										{item.title}
									</h3>
									<p className="text-slate-600 text-sm leading-relaxed">
										{item.desc}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Pricing */}
			<section id="pricing" className="py-24">
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold text-slate-900 mb-4">
							Transparent Pricing
						</h2>
						<p className="text-slate-600">
							Choose the plan that fits your professional needs.
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
						<div className="bg-white rounded-2xl p-8 border border-slate-200">
							<h3 className="text-lg font-semibold text-slate-900 mb-2">
								Free
							</h3>
							<div className="flex items-baseline gap-1 mb-6">
								<span className="text-4xl font-bold text-slate-900">$0</span>
								<span className="text-slate-500">/mo</span>
							</div>
							<ul className="space-y-4 mb-8">
								{[
									"Up to 5 invoices/mo",
									"Basic Templates",
									"Client Directory",
								].map((feat) => (
									<li
										key={feat}
										className="flex items-center gap-3 text-sm text-slate-600"
									>
										<Check className="w-4 h-4 text-blue-700" /> {feat}
									</li>
								))}
							</ul>
							<Link href="/signup">
							<Button  variant="outline" className="w-full rounded-lg">
								Start Free
							</Button>
							</Link>
						</div>

						<div className="bg-blue-900 rounded-2xl p-8 text-white relative">
							<div className="absolute -top-3 left-1/2 -translate-x-1/2">
								<span className="bg-white text-blue-900 text-xs font-bold px-3 py-1 rounded-full">
									Most Popular
								</span>
							</div>
							<h3 className="text-lg font-semibold mb-2">Pro</h3>
							<div className="flex items-baseline gap-1 mb-6">
								<span className="text-4xl font-bold">$19</span>
								<span className="text-blue-200">/mo</span>
							</div>
							<ul className="space-y-4 mb-8">
								{[
									"Unlimited Invoices",
									"Custom Branding",
									"Payment Integration",
									"Multi-currency Support",
								].map((feat) => (
									<li
										key={feat}
										className="flex items-center gap-3 text-sm text-blue-100"
									>
										<Check className="w-4 h-4 text-white" /> {feat}
									</li>
								))}
							</ul>
							<Link href="/signup">
							<Button className="w-full bg-white text-blue-900 hover:bg-blue-50 rounded-lg font-medium">
								Go Pro
							</Button>
							</Link>
						</div>

						<div className="bg-white rounded-2xl p-8 border border-slate-200">
							<h3 className="text-lg font-semibold text-slate-900 mb-2">
								Enterprise
							</h3>
							<div className="flex items-baseline gap-1 mb-6">
								<span className="text-4xl font-bold text-slate-900">$49</span>
								<span className="text-slate-500">/mo</span>
							</div>
							<ul className="space-y-4 mb-8">
								{[
									"All Pro Features",
									"API Access",
									"Team Collaboration",
									"Priority Support",
								].map((feat) => (
									<li
										key={feat}
										className="flex items-center gap-3 text-sm text-slate-600"
									>
										<Check className="w-4 h-4 text-blue-700" /> {feat}
									</li>
								))}
							</ul>
							<Button variant="outline" className="w-full rounded-lg">
								Contact Sales
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className="py-24">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-blue-900 rounded-3xl p-16 text-center">
						<h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
							Ready to streamline your billing?
						</h2>
						<p className="text-blue-200 mb-8 max-w-xl mx-auto">
							Join over 10,000 professionals who use LedgerFlow to reclaim their
							time and get paid faster.
						</p>
						<div className="flex items-center justify-center gap-4">
							<Link href="/signup">
								<Button className="bg-white text-blue-900 hover:bg-blue-50 h-12 px-8 rounded-lg font-medium">
									Get Started for Free
								</Button>
							</Link>
							<Button
								variant="outline"
								className="bg-transparent border-blue-400 text-white hover:bg-blue-800 h-12 px-8 rounded-lg font-medium"
							>
								Talk to an Expert
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="border-t border-slate-200 py-12">
				<div className="max-w-7xl mx-auto px-6">
					<div className="flex items-center justify-between flex-wrap gap-6">
						<div className="flex items-center gap-2">
							<div className="w-6 h-6 bg-blue-900 rounded flex items-center justify-center">
								<Landmark className="w-3 h-3 text-white" />
							</div>
							<span className="font-bold text-slate-900">LedgerFlow</span>
						</div>
						<div className="flex items-center gap-8 text-sm text-slate-500">
							<Link href="#" className="hover:text-slate-900 transition-colors">
								Privacy Policy
							</Link>
							<Link href="#" className="hover:text-slate-900 transition-colors">
								Terms of Service
							</Link>
							<Link href="#" className="hover:text-slate-900 transition-colors">
								Security
							</Link>
							<Link href="#" className="hover:text-slate-900 transition-colors">
								Contact Sales
							</Link>
							<Link href="#" className="hover:text-slate-900 transition-colors">
								API Docs
							</Link>
						</div>
						<p className="text-sm text-slate-400">
							© 2026 LedgerFlow Inc. All rights reserved.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}
