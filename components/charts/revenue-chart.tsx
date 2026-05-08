"use client";

import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	BarChart,
	Bar,
	PieChart,
	Pie,
	Cell,
	LineChart,
	Line,
} from "recharts";

const monthlyData = [
	{ month: "Jan", revenue: 42000, expenses: 28000 },
	{ month: "Feb", revenue: 38000, expenses: 26000 },
	{ month: "Mar", revenue: 55000, expenses: 32000 },
	{ month: "Apr", revenue: 48000, expenses: 30000 },
	{ month: "May", revenue: 62000, expenses: 35000 },
	{ month: "Jun", revenue: 58000, expenses: 33000 },
];

const statusData = [
	{ name: "Paid", value: 65, color: "#22c55e" },
	{ name: "Pending", value: 20, color: "#3b82f6" },
	{ name: "Overdue", value: 10, color: "#ef4444" },
	{ name: "Draft", value: 5, color: "#94a3b8" },
];

const clientGrowth = [
	{ month: "Jan", clients: 120 },
	{ month: "Feb", clients: 128 },
	{ month: "Mar", clients: 135 },
	{ month: "Apr", clients: 138 },
	{ month: "May", clients: 140 },
	{ month: "Jun", clients: 142 },
];

export function RevenueChart() {
	return (
		<ResponsiveContainer width="100%" height={300}>
			<AreaChart data={monthlyData}>
				<defs>
					<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
						<stop offset="5%" stopColor="#1e40af" stopOpacity={0.1} />
						<stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
					</linearGradient>
				</defs>
				<CartesianGrid
					strokeDasharray="3 3"
					vertical={false}
					stroke="#e2e8f0"
				/>
				<XAxis
					dataKey="month"
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
				/>
				<YAxis
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
					tickFormatter={(v) => `$${v / 1000}k`}
				/>
				<Tooltip
					contentStyle={{
						background: "#fff",
						border: "1px solid #e2e8f0",
						borderRadius: "8px",
						fontSize: "12px",
					}}
					formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
				/>
				<Area
					type="monotone"
					dataKey="revenue"
					stroke="#1e40af"
					strokeWidth={2}
					fill="url(#colorRevenue)"
				/>
				<Area
					type="monotone"
					dataKey="expenses"
					stroke="#94a3b8"
					strokeWidth={2}
					strokeDasharray="5 5"
					fill="none"
				/>
			</AreaChart>
		</ResponsiveContainer>
	);
}

export function InvoiceStatusChart() {
	return (
		<ResponsiveContainer width="100%" height={250}>
			<PieChart>
				<Pie
					data={statusData}
					cx="50%"
					cy="50%"
					innerRadius={60}
					outerRadius={90}
					paddingAngle={4}
					dataKey="value"
				>
					{statusData.map((entry, index) => (
						<Cell key={`cell-${index}`} fill={entry.color} />
					))}
				</Pie>
				<Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
			</PieChart>
		</ResponsiveContainer>
	);
}

export function ClientGrowthChart() {
	return (
		<ResponsiveContainer width="100%" height={200}>
			<LineChart data={clientGrowth}>
				<CartesianGrid
					strokeDasharray="3 3"
					vertical={false}
					stroke="#e2e8f0"
				/>
				<XAxis
					dataKey="month"
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
				/>
				<YAxis
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
					domain={[100, 150]}
				/>
				<Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
				<Line
					type="monotone"
					dataKey="clients"
					stroke="#1e40af"
					strokeWidth={2}
					dot={{ fill: "#1e40af", r: 4 }}
				/>
			</LineChart>
		</ResponsiveContainer>
	);
}

export function BarChartComponent() {
	return (
		<ResponsiveContainer width="100%" height={250}>
			<BarChart data={monthlyData}>
				<CartesianGrid
					strokeDasharray="3 3"
					vertical={false}
					stroke="#e2e8f0"
				/>
				<XAxis
					dataKey="month"
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
				/>
				<YAxis
					axisLine={false}
					tickLine={false}
					tick={{ fill: "#64748b", fontSize: 12 }}
					tickFormatter={(v) => `$${v / 1000}k`}
				/>
				<Tooltip
					contentStyle={{ borderRadius: "8px", fontSize: "12px" }}
					formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
				/>
				<Bar dataKey="revenue" fill="#1e40af" radius={[4, 4, 0, 0]} />
				<Bar dataKey="expenses" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
			</BarChart>
		</ResponsiveContainer>
	);
}
