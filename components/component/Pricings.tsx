import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const Pricings = () => {
	return (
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
						<h3 className="text-lg font-semibold text-slate-900 mb-2">Free</h3>
						<div className="flex items-baseline gap-1 mb-6">
							<span className="text-4xl font-bold text-slate-900">₦0</span>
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
							<Button variant="outline" className="w-full rounded-lg">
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
							<span className="text-4xl font-bold">₦1,900</span>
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
							<span className="text-4xl font-bold text-slate-900">₦4,900</span>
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
	);
};
export default Pricings;
