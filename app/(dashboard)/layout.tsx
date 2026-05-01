// import { redirect } from "next/navigation";
// import { createClient } from '@/lib/modules/supabase/server';
// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";

// export default async function DashboardLayout({
// 	children,
// }: {
// 	children: React.ReactNode;
// }) {
// 	const supabase = await createClient();
// 	const {
// 		data: { user },
// 	} = await supabase.auth.getUser();

// 	if (!user) redirect("/auth/login");

// 	const { data: profile } = await supabase
// 		.from("profiles")
// 		.select("*")
// 		.eq("id", user.id)
// 		.single();

// 	return (
// 		<div className="grid grid-cols-[220px_1fr] min-h-screen">
// 			{/* Sidebar */}
// 			<Sidebar plan={profile?.plan ?? "free"} />

// 			{/* Main content area */}
// 			<div className="flex flex-col min-h-screen">
// 				<TopBar user={user} profile={profile} />
// 				<main className="flex-1 p-8 bg-(--bg)">
// 					<div className="page-enter">{children}</div>
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function AppLayout({ children }: { children: React.ReactNode }) {
	return <DashboardLayout>{children}</DashboardLayout>;
}
