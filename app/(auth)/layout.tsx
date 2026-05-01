import Link from "next/link";
import { FileText } from "lucide-react";

export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
			<Link href="/" className="flex items-center gap-2 mb-8">
				<div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
					<FileText size={16} className="text-white" />
				</div>
				<span className="font-sora font-bold text-navy text-base tracking-tight">
					LedgerFlow
				</span>
			</Link>
			{children}
		</div>
	);
}
