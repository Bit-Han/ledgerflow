// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card } from "@/components/ui/card";
// import { settingsData } from "@/lib/data";
// import {
// 	Building2,
// 	Bell,
// 	Shield,
// 	CreditCard,
// 	Users,
// 	Palette,
// 	Save,
// 	Check,
// 	Globe,
// 	Mail,
// 	Smartphone,
// } from "lucide-react";

// export default function SettingsPage() {
// 	const [activeTab, setActiveTab] = useState("company");
// 	const [saved, setSaved] = useState(false);

// 	const tabs = [
// 		{ id: "company", label: "Company", icon: Building2 },
// 		{ id: "notifications", label: "Notifications", icon: Bell },
// 		{ id: "security", label: "Security", icon: Shield },
// 		{ id: "billing", label: "Billing", icon: CreditCard },
// 		{ id: "team", label: "Team", icon: Users },
// 		{ id: "appearance", label: "Appearance", icon: Palette },
// 	];

// 	const handleSave = () => {
// 		setSaved(true);
// 		setTimeout(() => setSaved(false), 2000);
// 	};

// 	return (
// 		<div className="max-w-7xl mx-auto space-y-8">
// 			{/* Header */}
// 			<div>
// 				<h1 className="text-3xl font-bold text-slate-900">Settings</h1>
// 				<p className="text-slate-600 mt-1">
// 					Manage your account preferences and workspace configuration
// 				</p>
// 			</div>

// 			<div className="grid lg:grid-cols-4 gap-8">
// 				{/* Sidebar Tabs */}
// 				<div className="lg:col-span-1">
// 					<Card className="p-2">
// 						<nav className="space-y-1">
// 							{tabs.map((tab) => {
// 								const Icon = tab.icon;
// 								return (
// 									<button
// 										key={tab.id}
// 										onClick={() => setActiveTab(tab.id)}
// 										className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
// 											activeTab === tab.id
// 												? "bg-blue-50 text-blue-700"
// 												: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
// 										}`}
// 									>
// 										<Icon
// 											className={`w-5 h-5 ${activeTab === tab.id ? "text-blue-700" : "text-slate-400"}`}
// 										/>
// 										{tab.label}
// 									</button>
// 								);
// 							})}
// 						</nav>
// 					</Card>
// 				</div>

// 				{/* Content */}
// 				<div className="lg:col-span-3 space-y-6">
// 					{activeTab === "company" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Company Information
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Update your business details and branding
// 									</p>
// 								</div>
// 								<Button
// 									onClick={handleSave}
// 									className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg"
// 								>
// 									{saved ? (
// 										<>
// 											<Check className="w-4 h-4 mr-2" />
// 											Saved
// 										</>
// 									) : (
// 										<>
// 											<Save className="w-4 h-4 mr-2" />
// 											Save Changes
// 										</>
// 									)}
// 								</Button>
// 							</div>

// 							<div className="space-y-6">
// 								<div className="flex items-center gap-6">
// 									<div className="w-20 h-20 bg-blue-900 rounded-2xl flex items-center justify-center">
// 										<Building2 className="w-10 h-10 text-white" />
// 									</div>
// 									<div>
// 										<Button
// 											variant="outline"
// 											size="sm"
// 											className="rounded-lg border-slate-200"
// 										>
// 											Change Logo
// 										</Button>
// 										<p className="text-xs text-slate-500 mt-2">
// 											Recommended: 400x400px, PNG or SVG
// 										</p>
// 									</div>
// 								</div>

// 								<div className="grid md:grid-cols-2 gap-6">
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Company Name
// 										</label>
// 										<Input
// 											defaultValue={settingsData.company.name}
// 											className="bg-slate-50"
// 										/>
// 									</div>
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Business Email
// 										</label>
// 										<Input
// 											defaultValue={settingsData.company.email}
// 											className="bg-slate-50"
// 										/>
// 									</div>
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Phone Number
// 										</label>
// 										<Input
// 											defaultValue={settingsData.company.phone}
// 											className="bg-slate-50"
// 										/>
// 									</div>
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Tax ID / EIN
// 										</label>
// 										<Input
// 											defaultValue={settingsData.company.taxId}
// 											className="bg-slate-50"
// 										/>
// 									</div>
// 								</div>

// 								<div>
// 									<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 										Business Address
// 									</label>
// 									<textarea
// 										defaultValue={settingsData.company.address}
// 										rows={3}
// 										className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
// 									/>
// 								</div>

// 								<div className="grid md:grid-cols-2 gap-6">
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Default Currency
// 										</label>
// 										<div className="relative">
// 											<Input
// 												defaultValue="USD ($)"
// 												className="bg-slate-50 pr-10"
// 											/>
// 											<Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
// 										</div>
// 									</div>
// 									<div>
// 										<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 											Default Payment Terms
// 										</label>
// 										<Input defaultValue="Net 15" className="bg-slate-50" />
// 									</div>
// 								</div>
// 							</div>
// 						</Card>
// 					)}

// 					{activeTab === "notifications" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Notification Preferences
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Choose how and when you want to be notified
// 									</p>
// 								</div>
// 								<Button
// 									onClick={handleSave}
// 									className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg"
// 								>
// 									{saved ? (
// 										<>
// 											<Check className="w-4 h-4 mr-2" />
// 											Saved
// 										</>
// 									) : (
// 										<>
// 											<Save className="w-4 h-4 mr-2" />
// 											Save Changes
// 										</>
// 									)}
// 								</Button>
// 							</div>

// 							<div className="space-y-6">
// 								<div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
// 									<div className="flex items-center gap-4">
// 										<div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
// 											<Mail className="w-5 h-5 text-blue-700" />
// 										</div>
// 										<div>
// 											<p className="text-sm font-semibold text-slate-900">
// 												Email Alerts
// 											</p>
// 											<p className="text-xs text-slate-500">
// 												Receive email notifications for important updates
// 											</p>
// 										</div>
// 									</div>
// 									<label className="relative inline-flex items-center cursor-pointer">
// 										<input
// 											type="checkbox"
// 											defaultChecked
// 											className="sr-only peer"
// 										/>
// 										<div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900" />
// 									</label>
// 								</div>

// 								<div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
// 									<div className="flex items-center gap-4">
// 										<div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
// 											<Bell className="w-5 h-5 text-orange-600" />
// 										</div>
// 										<div>
// 											<p className="text-sm font-semibold text-slate-900">
// 												Payment Reminders
// 											</p>
// 											<p className="text-xs text-slate-500">
// 												Get notified when invoices are due or overdue
// 											</p>
// 										</div>
// 									</div>
// 									<label className="relative inline-flex items-center cursor-pointer">
// 										<input
// 											type="checkbox"
// 											defaultChecked
// 											className="sr-only peer"
// 										/>
// 										<div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900" />
// 									</label>
// 								</div>

// 								<div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
// 									<div className="flex items-center gap-4">
// 										<div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
// 											<Smartphone className="w-5 h-5 text-purple-600" />
// 										</div>
// 										<div>
// 											<p className="text-sm font-semibold text-slate-900">
// 												Weekly Reports
// 											</p>
// 											<p className="text-xs text-slate-500">
// 												Receive a summary of your weekly activity
// 											</p>
// 										</div>
// 									</div>
// 									<label className="relative inline-flex items-center cursor-pointer">
// 										<input type="checkbox" className="sr-only peer" />
// 										<div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900" />
// 									</label>
// 								</div>

// 								<div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
// 									<div className="flex items-center gap-4">
// 										<div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
// 											<Users className="w-5 h-5 text-green-600" />
// 										</div>
// 										<div>
// 											<p className="text-sm font-semibold text-slate-900">
// 												New Client Alerts
// 											</p>
// 											<p className="text-xs text-slate-500">
// 												Get notified when a new client is added
// 											</p>
// 										</div>
// 									</div>
// 									<label className="relative inline-flex items-center cursor-pointer">
// 										<input
// 											type="checkbox"
// 											defaultChecked
// 											className="sr-only peer"
// 										/>
// 										<div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900" />
// 									</label>
// 								</div>
// 							</div>
// 						</Card>
// 					)}

// 					{activeTab === "security" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Security Settings
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Manage your password and account security
// 									</p>
// 								</div>
// 							</div>

// 							<div className="space-y-6">
// 								<div className="p-4 rounded-xl border border-slate-100">
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Change Password
// 									</h3>
// 									<div className="space-y-4 max-w-md">
// 										<div>
// 											<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 												Current Password
// 											</label>
// 											<Input type="password" className="bg-slate-50" />
// 										</div>
// 										<div>
// 											<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 												New Password
// 											</label>
// 											<Input type="password" className="bg-slate-50" />
// 										</div>
// 										<div>
// 											<label className="block text-sm font-medium text-slate-700 mb-1.5">
// 												Confirm New Password
// 											</label>
// 											<Input type="password" className="bg-slate-50" />
// 										</div>
// 										<Button className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg">
// 											Update Password
// 										</Button>
// 									</div>
// 								</div>

// 								<div className="p-4 rounded-xl border border-slate-100">
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Two-Factor Authentication
// 									</h3>
// 									<div className="flex items-center justify-between">
// 										<div>
// 											<p className="text-sm text-slate-600">
// 												Add an extra layer of security to your account
// 											</p>
// 											<p className="text-xs text-slate-500 mt-1">
// 												Currently disabled
// 											</p>
// 										</div>
// 										<Button
// 											variant="outline"
// 											className="rounded-lg border-slate-200"
// 										>
// 											Enable 2FA
// 										</Button>
// 									</div>
// 								</div>

// 								<div className="p-4 rounded-xl border border-slate-100">
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Active Sessions
// 									</h3>
// 									<div className="space-y-3">
// 										<div className="flex items-center justify-between">
// 											<div className="flex items-center gap-3">
// 												<div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
// 													<Globe className="w-4 h-4 text-green-600" />
// 												</div>
// 												<div>
// 													<p className="text-sm font-medium text-slate-900">
// 														Chrome on MacOS
// 													</p>
// 													<p className="text-xs text-slate-500">
// 														San Francisco, CA · Current session
// 													</p>
// 												</div>
// 											</div>
// 											<Badge variant="success" className="text-xs">
// 												Active
// 											</Badge>
// 										</div>
// 									</div>
// 								</div>
// 							</div>
// 						</Card>
// 					)}

// 					{activeTab === "billing" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Billing & Subscription
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Manage your plan and payment methods
// 									</p>
// 								</div>
// 							</div>

// 							<div className="space-y-6">
// 								<div className="p-6 rounded-xl bg-blue-900 text-white">
// 									<div className="flex items-center justify-between mb-4">
// 										<div>
// 											<p className="text-sm text-blue-200">Current Plan</p>
// 											<h3 className="text-2xl font-bold">Enterprise</h3>
// 										</div>
// 										<Badge className="bg-white text-blue-900">Active</Badge>
// 									</div>
// 									<p className="text-blue-200 text-sm">
// 										$49/month · Renews on May 15, 2024
// 									</p>
// 								</div>

// 								<div className="p-4 rounded-xl border border-slate-100">
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Payment Methods
// 									</h3>
// 									<div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
// 										<div className="flex items-center gap-3">
// 											<div className="w-10 h-6 bg-slate-800 rounded flex items-center justify-center">
// 												<span className="text-white text-[8px] font-bold">
// 													VISA
// 												</span>
// 											</div>
// 											<div>
// 												<p className="text-sm font-medium text-slate-900">
// 													Visa ending in 4242
// 												</p>
// 												<p className="text-xs text-slate-500">Expires 12/25</p>
// 											</div>
// 										</div>
// 										<Badge variant="secondary" className="text-xs">
// 											Default
// 										</Badge>
// 									</div>
// 								</div>

// 								<div className="p-4 rounded-xl border border-slate-100">
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Billing History
// 									</h3>
// 									<div className="space-y-3">
// 										{[
// 											{ date: "Apr 15, 2024", amount: 49.0, status: "Paid" },
// 											{ date: "Mar 15, 2024", amount: 49.0, status: "Paid" },
// 											{ date: "Feb 15, 2024", amount: 49.0, status: "Paid" },
// 										].map((bill, i) => (
// 											<div
// 												key={i}
// 												className="flex items-center justify-between py-2"
// 											>
// 												<div>
// 													<p className="text-sm font-medium text-slate-900">
// 														Enterprise Plan
// 													</p>
// 													<p className="text-xs text-slate-500">{bill.date}</p>
// 												</div>
// 												<div className="flex items-center gap-4">
// 													<span className="text-sm font-semibold text-slate-900">
// 														${bill.amount.toFixed(2)}
// 													</span>
// 													<Badge variant="success" className="text-xs">
// 														{bill.status}
// 													</Badge>
// 												</div>
// 											</div>
// 										))}
// 									</div>
// 								</div>
// 							</div>
// 						</Card>
// 					)}

// 					{activeTab === "team" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Team Members
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Manage access and permissions for your team
// 									</p>
// 								</div>
// 								<Button className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg">
// 									<Users className="w-4 h-4 mr-2" />
// 									Invite Member
// 								</Button>
// 							</div>

// 							<div className="space-y-4">
// 								{[
// 									{
// 										name: "Alex Rivera",
// 										email: "alex@ledgerflow.com",
// 										role: "Owner",
// 										status: "Active",
// 									},
// 									{
// 										name: "Sarah Chen",
// 										email: "sarah@ledgerflow.com",
// 										role: "Admin",
// 										status: "Active",
// 									},
// 									{
// 										name: "Marcus Knight",
// 										email: "marcus@ledgerflow.com",
// 										role: "Editor",
// 										status: "Active",
// 									},
// 									{
// 										name: "Elena Aris",
// 										email: "elena@ledgerflow.com",
// 										role: "Viewer",
// 										status: "Pending",
// 									},
// 								].map((member, i) => (
// 									<div
// 										key={i}
// 										className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors"
// 									>
// 										<div className="flex items-center gap-3">
// 											<div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600">
// 												{member.name
// 													.split(" ")
// 													.map((n) => n[0])
// 													.join("")}
// 											</div>
// 											<div>
// 												<p className="text-sm font-semibold text-slate-900">
// 													{member.name}
// 												</p>
// 												<p className="text-xs text-slate-500">{member.email}</p>
// 											</div>
// 										</div>
// 										<div className="flex items-center gap-4">
// 											<span className="text-sm text-slate-600">
// 												{member.role}
// 											</span>
// 											<Badge
// 												variant={
// 													member.status === "Active" ? "success" : "warning"
// 												}
// 												className="text-xs"
// 											>
// 												{member.status}
// 											</Badge>
// 										</div>
// 									</div>
// 								))}
// 							</div>
// 						</Card>
// 					)}

// 					{activeTab === "appearance" && (
// 						<Card className="p-6">
// 							<div className="flex items-center justify-between mb-6">
// 								<div>
// 									<h2 className="text-lg font-semibold text-slate-900">
// 										Appearance
// 									</h2>
// 									<p className="text-sm text-slate-500">
// 										Customize the look and feel of your workspace
// 									</p>
// 								</div>
// 							</div>

// 							<div className="space-y-6">
// 								<div>
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Theme
// 									</h3>
// 									<div className="grid grid-cols-3 gap-4">
// 										<button className="p-4 rounded-xl border-2 border-blue-900 bg-white text-center">
// 											<div className="w-full h-20 bg-white rounded-lg border border-slate-200 mb-3" />
// 											<p className="text-sm font-medium text-slate-900">
// 												Light
// 											</p>
// 										</button>
// 										<button className="p-4 rounded-xl border border-slate-200 bg-white text-center hover:border-slate-300 transition-colors">
// 											<div className="w-full h-20 bg-slate-900 rounded-lg mb-3" />
// 											<p className="text-sm font-medium text-slate-900">Dark</p>
// 										</button>
// 										<button className="p-4 rounded-xl border border-slate-200 bg-white text-center hover:border-slate-300 transition-colors">
// 											<div className="w-full h-20 bg-gradient-to-b from-white to-slate-900 rounded-lg mb-3" />
// 											<p className="text-sm font-medium text-slate-900">
// 												System
// 											</p>
// 										</button>
// 									</div>
// 								</div>

// 								<div>
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Accent Color
// 									</h3>
// 									<div className="flex items-center gap-3">
// 										{[
// 											"#1e3a8a",
// 											"#dc2626",
// 											"#059669",
// 											"#d97706",
// 											"#7c3aed",
// 											"#db2777",
// 										].map((color) => (
// 											<button
// 												key={color}
// 												className={`w-10 h-10 rounded-full transition-transform hover:scale-110 ${color === "#1e3a8a" ? "ring-2 ring-offset-2 ring-slate-900" : ""}`}
// 												style={{ backgroundColor: color }}
// 											/>
// 										))}
// 									</div>
// 								</div>

// 								<div>
// 									<h3 className="text-sm font-semibold text-slate-900 mb-4">
// 										Invoice Template
// 									</h3>
// 									<div className="grid grid-cols-2 gap-4">
// 										<button className="p-4 rounded-xl border-2 border-blue-900 bg-white">
// 											<div className="w-full h-32 bg-slate-50 rounded-lg border border-slate-200 mb-3 p-3">
// 												<div className="h-3 w-1/3 bg-slate-300 rounded mb-2" />
// 												<div className="h-2 w-2/3 bg-slate-200 rounded mb-1" />
// 												<div className="h-2 w-1/2 bg-slate-200 rounded" />
// 											</div>
// 											<p className="text-sm font-medium text-slate-900">
// 												Professional
// 											</p>
// 										</button>
// 										<button className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors">
// 											<div className="w-full h-32 bg-slate-50 rounded-lg border border-slate-200 mb-3 p-3">
// 												<div className="h-3 w-1/3 bg-slate-300 rounded mb-2" />
// 												<div className="h-2 w-2/3 bg-slate-200 rounded mb-1" />
// 												<div className="h-2 w-1/2 bg-slate-200 rounded" />
// 											</div>
// 											<p className="text-sm font-medium text-slate-900">
// 												Minimal
// 											</p>
// 										</button>
// 									</div>
// 								</div>
// 							</div>
// 						</Card>
// 					)}
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/modules/supabase/client";
import {
	Building2,
	Bell,
	Shield,
	CreditCard,
	Users,
	Palette,
	Save,
	Check,
	Globe,
	// Mail,
	// Smartphone,
} from "lucide-react";

interface Profile {
	id: string;
	full_name?: string | null;
	email?: string | null;
	company_name?: string | null;
	phone?: string | null;
	tax_id?: string | null;
	address?: string | null;
	currency?: string | null;
	payment_terms?: string | null;
	plan?: string | null;
}

interface SettingsPageProps {
	initialProfile: Profile | null;
}

export default function SettingsPage({ initialProfile }: SettingsPageProps) {
	const supabase = createClient();

	const [activeTab, setActiveTab] = useState("company");
	const [saved, setSaved] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	const [formData, setFormData] = useState({
		company_name: initialProfile?.company_name || "",
		email: initialProfile?.email || "",
		phone: initialProfile?.phone || "",
		tax_id: initialProfile?.tax_id || "",
		address: initialProfile?.address || "",
		currency: initialProfile?.currency || "USD ($)",
		payment_terms: initialProfile?.payment_terms || "Net 15",
	});

	const tabs = [
		{ id: "company", label: "Company", icon: Building2 },
		{ id: "notifications", label: "Notifications", icon: Bell },
		{ id: "security", label: "Security", icon: Shield },
		{ id: "billing", label: "Billing", icon: CreditCard },
		{ id: "team", label: "Team", icon: Users },
		{ id: "appearance", label: "Appearance", icon: Palette },
	];

	async function handleSave() {
		setSaving(true);
		setSaved(false);
		setError("");

		try {
			const {
				data: { user },
			} = await supabase.auth.getUser();

			if (!user) {
				setError("User session not found");
				setSaving(false);
				return;
			}

			const { error } = await supabase
				.from("profiles")
				.update({
					company_name: formData.company_name,
					email: formData.email,
					phone: formData.phone,
					tax_id: formData.tax_id,
					address: formData.address,
					currency: formData.currency,
					payment_terms: formData.payment_terms,
				})
				.eq("id", user.id);

			if (error) {
				setError(error.message);
				setSaving(false);
				return;
			}

			setSaved(true);

			setTimeout(() => {
				setSaved(false);
			}, 2000);
		} catch {
			setError("Something went wrong while saving settings.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<div className="max-w-7xl mx-auto space-y-8">
			<div>
				<h1 className="text-3xl font-bold text-slate-900">Settings</h1>

				<p className="text-slate-600 mt-1">
					Manage your account preferences and workspace configuration
				</p>
			</div>

			<div className="grid lg:grid-cols-4 gap-8">
				<div className="lg:col-span-1">
					<Card className="p-2">
						<nav className="space-y-1">
							{tabs.map((tab) => {
								const Icon = tab.icon;

								return (
									<button
										key={tab.id}
										onClick={() => setActiveTab(tab.id)}
										className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
											activeTab === tab.id
												? "bg-blue-50 text-blue-700"
												: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
										}`}
									>
										<Icon
											className={`w-5 h-5 ${
												activeTab === tab.id
													? "text-blue-700"
													: "text-slate-400"
											}`}
										/>

										{tab.label}
									</button>
								);
							})}
						</nav>
					</Card>
				</div>

				<div className="lg:col-span-3 space-y-6">
					{activeTab === "company" && (
						<Card className="p-6">
							<div className="flex items-center justify-between mb-6">
								<div>
									<h2 className="text-lg font-semibold text-slate-900">
										Company Information
									</h2>

									<p className="text-sm text-slate-500">
										Update your business details and branding
									</p>
								</div>

								<Button
									onClick={handleSave}
									disabled={saving}
									className="bg-blue-900 hover:bg-blue-950 text-white rounded-lg"
								>
									{saved ? (
										<>
											<Check className="w-4 h-4 mr-2" />
											Saved
										</>
									) : (
										<>
											<Save className="w-4 h-4 mr-2" />
											{saving ? "Saving..." : "Save Changes"}
										</>
									)}
								</Button>
							</div>

							{error && (
								<div className="mb-4 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-3">
									{error}
								</div>
							)}

							<div className="space-y-6">
								<div className="flex items-center gap-6">
									<div className="w-20 h-20 bg-blue-900 rounded-2xl flex items-center justify-center">
										<Building2 className="w-10 h-10 text-white" />
									</div>

									<div>
										<Button
											variant="outline"
											size="sm"
											className="rounded-lg border-slate-200"
										>
											Change Logo
										</Button>

										<p className="text-xs text-slate-500 mt-2">
											Recommended: 400x400px, PNG or SVG
										</p>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-6">
									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Company Name
										</label>

										<Input
											value={formData.company_name}
											onChange={(e) =>
												setFormData({
													...formData,
													company_name: e.target.value,
												})
											}
											className="bg-slate-50"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Business Email
										</label>

										<Input
											value={formData.email}
											onChange={(e) =>
												setFormData({
													...formData,
													email: e.target.value,
												})
											}
											className="bg-slate-50"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Phone Number
										</label>

										<Input
											value={formData.phone}
											onChange={(e) =>
												setFormData({
													...formData,
													phone: e.target.value,
												})
											}
											className="bg-slate-50"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Tax ID / EIN
										</label>

										<Input
											value={formData.tax_id}
											onChange={(e) =>
												setFormData({
													...formData,
													tax_id: e.target.value,
												})
											}
											className="bg-slate-50"
										/>
									</div>
								</div>

								<div>
									<label className="block text-sm font-medium text-slate-700 mb-1.5">
										Business Address
									</label>

									<textarea
										value={formData.address}
										onChange={(e) =>
											setFormData({
												...formData,
												address: e.target.value,
											})
										}
										rows={3}
										className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
									/>
								</div>

								<div className="grid md:grid-cols-2 gap-6">
									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Default Currency
										</label>

										<div className="relative">
											<Input
												value={formData.currency}
												onChange={(e) =>
													setFormData({
														...formData,
														currency: e.target.value,
													})
												}
												className="bg-slate-50 pr-10"
											/>

											<Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
										</div>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-1.5">
											Default Payment Terms
										</label>

										<Input
											value={formData.payment_terms}
											onChange={(e) =>
												setFormData({
													...formData,
													payment_terms: e.target.value,
												})
											}
											className="bg-slate-50"
										/>
									</div>
								</div>
							</div>
						</Card>
					)}
				</div>
			</div>
		</div>
	);
}