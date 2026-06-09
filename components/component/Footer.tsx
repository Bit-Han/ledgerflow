import { Landmark } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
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
							©2026 LedgerFlow Inc. All rights reserved.
						</p>
					</div>
				</div>
			</footer>
  )
}

export default Footer