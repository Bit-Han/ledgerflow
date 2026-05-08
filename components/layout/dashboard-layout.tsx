import { Profile } from "@/lib/types/database";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { createClient } from "@/lib/modules/supabase/server";
import { redirect } from "next/navigation";

interface DashboardLayoutProps {
	children: React.ReactNode;
}

export async function DashboardLayout({ children }: DashboardLayoutProps) {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		redirect("/login");
	}

	const { data: profile } = await supabase
		.from("profiles")
		.select("*")
		.eq("id", user.id)
		.single();
const typedProfile = profile as Profile | null;
	return (
		<div className="min-h-screen bg-slate-50">
			<Sidebar plan={typedProfile?.plan ?? "free"} />

			<div className="ml-64">
				<Topbar user={user} profile={profile} />

				<main className="p-8">{children}</main>
			</div>
		</div>
	);
}