"use client";

import { Search, Bell, HelpCircle, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { getInitials } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/lib/types/database";

interface TopBarProps {
    user: User;
    profile: Profile | null;
}

export function Topbar({ user, profile }: TopBarProps) {

    const displayName = profile?.full_name || user.email?.split("@")[0] || "User";
        const initials = getInitials(displayName);
        const firstName = displayName.split(" ")[0];

	return (
		<header className="sticky top-0 z-30 bg-white border-b border-slate-200">
			<div className="flex items-center justify-between h-16 px-8">
				<div className="flex-1 max-w-xl">
					<div className="relative">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
						<Input
							type="search"
							placeholder="Search invoices, clients..."
							className="pl-10 w-full bg-slate-50 border-slate-200"
						/>
					</div>
				</div>

				<div className="flex items-center gap-4 ml-4">
					<button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
						<Bell className="w-5 h-5" />
						<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
					</button>
					<button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
						<HelpCircle className="w-5 h-5" />
					</button>
					<button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
						<Settings className="w-5 h-5" />
					</button>
					<div className="flex items-center gap-3 pl-4 border-l border-slate-200">
						<div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">
							{initials}
						</div>
						<span className="text-sm font-medium text-slate-700">
							{firstName}
						</span>
					</div>
				</div>
			</div>
		</header>
	);
}
