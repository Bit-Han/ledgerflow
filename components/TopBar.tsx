// "use client";

// import { Search, Bell, HelpCircle, Settings } from "lucide-react";

// interface TopBarProps {
// 	placeholder?: string;
// 	user?: { name?: string; email?: string } | null;
// }

// export default function TopBar({
// 	placeholder = "Search invoices, clients...",
// 	user,
// }: TopBarProps) {
// 	const initials = user?.name
// 		? user.name
// 				.split(" ")
// 				.map((n) => n[0])
// 				.join("")
// 				.slice(0, 2)
// 				.toUpperCase()
// 		: user?.email?.[0]?.toUpperCase() || "U";

// 	return (
// 		<header className="flex justify-around items-center gap-4 px-8 h-15 bg-white border-b border-(--border) sticky top-0 z-30">
// 			{/* Search */}
// 			<div className="flex-1 max-w-120 relative">
// 				<Search
// 					size={15}
// 					className="absolute left-2 top-1/2 -translate-y-1/2 text-(--text-muted)"
// 				/>
// 				<input
// 					placeholder={placeholder}
// 					className="w-full h-8 pl-8 border border-(--border) rounded-lg text-[13px] bg-[#f8fafc] outline-none text-(--text-primary) font-(--font-body)"
// 				/>
// 			</div>

// 			{/* Right icons */}
// 			<div className="flex items-center gap-1">
// 				<button className="p-2 border-none bg-transparent cursor-pointer rounded-lg text-(--text-secondary)">
// 					<Bell size={18} />
// 				</button>
// 				<button className="p-2 border-none bg-transparent cursor-pointer rounded-lg text-(--text-secondary)">
// 					<HelpCircle size={18} />
// 				</button>
// 				<button className="p-2 border-none bg-transparent cursor-pointer rounded-lg text-(--text-secondary)">
// 					<Settings size={18} />
// 				</button>

// 				{/* Avatar */}
// 				<div className="w-8.5 h-8.5 rounded-full bg-(--navy) flex items-center justify-center text-white text-[12px] font-bold ml-2 cursor-pointer shrink-0">
// 					{initials}
// 				</div>

// 				<span className="text-[13px] font-medium text-(--text-primary) ml-1.5">
// 					{user?.name || user?.email || "User"}
// 				</span>
// 			</div>
// 		</header>
// 	);
// }

"use client";

import { Search, Bell, HelpCircle, Settings } from "lucide-react";
import Link from "next/link";
import { getInitials } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/lib/types/database";

interface TopBarProps {
	user: User;
	profile: Profile | null;
}

export default function TopBar({ user, profile }: TopBarProps) {
	const displayName = profile?.full_name || user.email?.split("@")[0] || "User";
	const initials = getInitials(displayName);
	const firstName = displayName.split(" ")[0];

	return (
		<header className="h-14 bg-white border-b border-slate-200 flex items-center px-6 gap-4 shrink-0">
			{/* Search */}
			<div className="flex-1 max-w-md">
				<div className="relative">
					<Search
						size={14}
						className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
					/>
					<input
						type="text"
						placeholder="Search clients, invoices, or transactions..."
						className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 placeholder:text-slate-400 transition-all"
					/>
				</div>
			</div>

			{/* Right actions */}
			<div className="flex items-center gap-1.5 ml-auto">
				<button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors relative">
					<Bell size={16} />
					<span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
				</button>
				<button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
					<HelpCircle size={16} />
				</button>
				<Link
					href="/dashboard/settings"
					className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
				>
					<Settings size={16} />
				</Link>

				{/* Avatar */}
				<div className="flex items-center gap-2 ml-2 cursor-pointer group">
					<div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center">
						{profile?.avatar_url ? (
							// eslint-disable-next-line @next/next/no-img-element
							<img
								src={profile.avatar_url}
								alt={displayName}
								className="w-full h-full rounded-full object-cover"
							/>
						) : (
							<span className="text-white text-xs font-bold">{initials}</span>
						)}
					</div>
					<span className="text-sm font-semibold text-navy hidden sm:block">
						{firstName}
					</span>
				</div>
			</div>
		</header>
	);
}