// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";

// const page = () => {
//   return (
// 		<div className="grid grid-cols-[220px_1fr] min-h-screen">
// 			<Sidebar />
// 			<div className="flex flex-col">
// 				<TopBar />
// 				<div className="p-4"> Settings</div>
// 			</div>
// 		</div>
// 	);
// }

// export default page;


import { redirect } from 'next/navigation'
import { createClient } from '@/lib/modules/supabase/server';
import SettingsForm from '@/components/SettingsForm'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="font-sora text-2xl font-bold text-navy mb-1">Settings</h1>
        <p className="text-slate-500 text-sm">Manage your account and business preferences</p>
      </div>
      <SettingsForm user={user} profile={profile} />
    </div>
  )
}