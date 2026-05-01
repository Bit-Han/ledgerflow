"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/modules/supabase/client";
import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Plus,
  Landmark,
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
]

interface SidebarProps {
  plan: string;
}

export function Sidebar({ plan }: SidebarProps) {
  const pathname = usePathname();
    const router = useRouter();
  
    async function handleLogout() {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    }

  return (
		<aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col">
			<div className="p-6">
				<Link href="/dashboard" className="flex items-center gap-2">
					<div className="flex items-center justify-center w-8 h-8 bg-blue-900 rounded-lg">
						<Landmark className="w-5 h-5 text-white" />
					</div>
					<div>
						<h1 className="text-lg font-bold text-slate-900 leading-tight">
							LedgerFlow
						</h1>
						<p className="text-[10px] text-slate-500 uppercase tracking-wider">
							{plan} Plan
						</p>
					</div>
				</Link>
			</div>

			<nav className="flex-1 px-4 space-y-1">
				{navItems.map((item) => {
					const isActive =
						pathname === item.href || pathname.startsWith(item.href + "/");
					const Icon = item.icon;
					return (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
								isActive
									? "bg-blue-50 text-blue-700 border-l-4 border-blue-700 -ml-4 pl-5"
									: "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
							)}
						>
							<Icon
								className={cn(
									"w-5 h-5",
									isActive ? "text-blue-700" : "text-slate-400",
								)}
							/>
							{item.label}
						</Link>
					);
				})}
			</nav>

			<div className="p-4 space-y-1">
				<Link
					href="/dashboard/invoices/new"
					className="flex items-center justify-center gap-2 w-full bg-blue-900 text-white rounded-lg py-3 text-sm font-medium hover:bg-blue-950 transition-colors mb-4"
				>
					<Plus className="w-4 h-4" />
					Create New Invoice
				</Link>

				<Link
					href="/dashboard/settings"
					className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-500 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors"
				>
					<HelpCircle className="w-5 h-5 text-slate-400" />
					Support
				</Link>
				<Link
          onClick={handleLogout}
					href="/login"
					className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
				>
					<LogOut className="w-5 h-5 text-red-500" />
					Logout
				</Link>
			</div>
		</aside>
	);
}
