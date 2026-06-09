import { Landmark } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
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
	);
}

export default Navbar