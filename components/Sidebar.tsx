// "use client";
// // components/Sidebar.tsx
// // Persistent left sidebar matching LedgerFlow design

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
// 	LayoutDashboard,
// 	FileText,
// 	Users,
// 	BarChart2,
// 	Settings,
// 	HelpCircle,
// 	LogOut,
// 	Plus,
// } from "lucide-react";

// const navItems = [
// 	{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
// 	{ href: "/invoices", label: "Invoices", icon: FileText },
// 	{ href: "/clients", label: "Clients", icon: Users },
// 	{ href: "/analytics", label: "Analytics", icon: BarChart2 },
// 	{ href: "/settings", label: "Settings", icon: Settings },
// ];

// export default function Sidebar() {
// 	const pathname = usePathname();

// 	return (
// 		<aside className="bg-white border-r border-(--border) flex flex-col h-screen sticky top-0 z-40 w-[220px]">
// 			{/* Logo */}
// 			<div className="pt-6 px-5 pb-5 border-b border-(--border)">
// 				<div className="flex items-center gap-2">
// 					<div className="w-9 h-9 bg-(--navy) rounded-[10px] flex items-center justify-center">
// 						<span className="text-white font-extrabold text-sm font-(--font-display)">
// 							L
// 						</span>
// 					</div>
// 					<div>
// 						<div className="font-(--font-display) font-bold text-[15px] text-(--text-primary)">
// 							LedgerFlow
// 						</div>
// 						<div className="text-[10px] text-(--text-muted) font-medium">
// 							Enterprise Plan
// 						</div>
// 					</div>
// 				</div>
// 			</div>

// 			{/* Nav */}
// 			<nav className="flex-1 p-3">
// 				{navItems.map(({ href, label, icon: Icon }) => {
// 					const active =
// 						pathname === href ||
// 						(href !== "/dashboard" && pathname.startsWith(href));
// 					return (
// 						<Link
// 							key={href}
// 							href={href}
// 							className={`flex items-center gap-2.5 px-3 py-[9px] rounded-[9px] mb-[2px] text-sm no-underline transition-all duration-100 ${
// 								active
// 									? "text-(--navy) bg-[#eff6ff] font-semibold"
// 									: "text-(--text-secondary) font-normal bg-transparent"
// 							}`}
// 						>
// 							<Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
// 							{label}
// 						</Link>
// 					);
// 				})}
// 			</nav>

// 			{/* Create Invoice CTA */}
// 			<div className="py-3 px-4">
// 				<Link
// 					href="/invoices/new"
// 					className="inline-flex items-center gap-1.5 py-[9px] px-[18px] rounded-lg text-sm font-semibold cursor-pointer transition-all duration-150 border-0 font-(--font-body) bg-(--navy) text-white w-full justify-center text-sm"
// 				>
// 					<Plus size={15} />
// 					Create New Invoice
// 				</Link>
// 			</div>

// 			{/* Bottom links */}
// 			<div className="border-t border-(--border) p-3">
// 				<Link
// 					href="/support"
// 					className="flex items-center gap-2.5 px-3 py-2 text-(--text-secondary) text-[13px] no-underline rounded-lg"
// 				>
// 					<HelpCircle size={16} /> Support
// 				</Link>
// 				<button
// 					onClick={() => {
// 						window.location.href = "/login";
// 					}}
// 					className="flex items-center gap-2.5 px-3 py-2 text-(--text-secondary) text-[13px] bg-transparent border-0 cursor-pointer rounded-lg w-full"
// 				>
// 					<LogOut size={16} /> Logout
// 				</button>
// 			</div>
// 		</aside>
// 	);
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	LayoutDashboard,
	FileText,
	Users,
	BarChart2,
	Settings,
	HelpCircle,
	LogOut,
	Plus,
} from "lucide-react";
import { createClient } from "@/lib/modules/supabase/client";
import { useRouter } from "next/navigation";

const navItems = [
	{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
	{ href: "/dashboard/invoices", label: "Invoices", icon: FileText },
	{ href: "/dashboard/clients", label: "Clients", icon: Users },
	{ href: "/dashboard/analytics", label: "Analytics", icon: BarChart2 },
	{ href: "/dashboard/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
	plan: string;
}

export default function Sidebar({ plan }: SidebarProps) {
	const pathname = usePathname();
	const router = useRouter();

	async function handleLogout() {
		const supabase = createClient();
		await supabase.auth.signOut();
		router.push("/");
		router.refresh();
	}

	return (
		<aside className="w-[200px] shrink-0 bg-white border-r border-slate-200 flex flex-col h-full">
			{/* Logo */}
			<div className="px-5 py-5 border-b border-slate-100">
				<div className="flex items-center gap-2">
					<div className="w-7 h-7 rounded-md bg-navy flex items-center justify-center shrink-0">
						<FileText size={13} className="text-white" />
					</div>
					<div>
						<p className="font-sora font-bold text-navy text-sm leading-none">
							LedgerFlow
						</p>
						<p className="text-[10px] text-slate-400 capitalize mt-0.5">
							{plan} Plan
						</p>
					</div>
				</div>
			</div>

			{/* Nav */}
			<nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
				{navItems.map(({ href, label, icon: Icon }) => {
					const isActive =
						href === "/dashboard"
							? pathname === "/dashboard"
							: pathname.startsWith(href);

					return (
						<Link
							key={href}
							href={href}
							className={`sidebar-link ${isActive ? "active" : ""}`}
						>
							<Icon size={16} />
							<span>{label}</span>
						</Link>
					);
				})}
			</nav>

			{/* Create Invoice CTA */}
			<div className="px-3 pb-4">
				<Link
					href="/dashboard/invoices/new"
					className="flex items-center justify-center gap-2 w-full bg-navy hover:bg-navy-mid text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
				>
					<Plus size={15} />
					Create New Invoice
				</Link>
			</div>

			{/* Bottom links */}
			<div className="border-t border-slate-100 px-3 py-3 space-y-0.5">
				<Link href="/dashboard/settings" className="sidebar-link">
					<HelpCircle size={15} />
					<span>Support</span>
				</Link>
				<button
					onClick={handleLogout}
					className="sidebar-link w-full text-left"
				>
					<LogOut size={15} />
					<span>Logout</span>
				</button>
			</div>
		</aside>
	);
}


