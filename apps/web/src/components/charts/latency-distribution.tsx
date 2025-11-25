'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { LatencyDistribution } from '@/lib/mock/services/analytics';

interface LatencyDistributionChartProps {
	data: LatencyDistribution;
}

export function LatencyDistributionChart({ data }: LatencyDistributionChartProps) {
	const chartData = [
		{ name: 'P50', value: data.p50, color: 'hsl(142.1, 76.2%, 36.3%)' },
		{ name: 'P95', value: data.p95, color: 'hsl(47.9, 95.8%, 53.1%)' },
		{ name: 'P99', value: data.p99, color: 'hsl(0, 72.2%, 50.6%)' },
		{ name: 'P99.9', value: data.p999, color: 'hsl(280, 100%, 70%)' },
		{ name: 'Mean', value: data.mean, color: 'hsl(217.2, 91.2%, 59.8%)' },
	];

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.95 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.5, delay: 0.2 }}
			className="h-full w-full"
		>
			<ResponsiveContainer width="100%" height="100%">
				<BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
					<defs>
						{chartData.map((entry, index) => (
							<linearGradient key={entry.name} id={`latencyGradient-${index}`} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={entry.color} stopOpacity={0.9} />
								<stop offset="100%" stopColor={entry.color} stopOpacity={0.5} />
							</linearGradient>
						))}
					</defs>
					<XAxis
						dataKey="name"
						tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 500 }}
						stroke="rgba(255, 255, 255, 0.05)"
						tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
						axisLine={false}
					/>
					<YAxis
						tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 500 }}
						stroke="rgba(255, 255, 255, 0.05)"
						tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
						axisLine={false}
						width={50}
						label={{ value: 'ms', position: 'insideLeft', fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
					/>
					<Tooltip
						content={({ active, payload }) => {
							if (active && payload && payload.length) {
								return (
									<div className="glass-card rounded-lg border border-border/50 p-3 shadow-xl">
										<p className="text-sm font-semibold mb-1">{payload[0].payload.name}</p>
										<p className="text-lg font-bold">{payload[0].value}ms</p>
									</div>
								);
							}
							return null;
						}}
					/>
					<Bar
						dataKey="value"
						radius={[8, 8, 0, 0]}
						animationDuration={1000}
						animationEasing="ease-out"
					>
						{chartData.map((entry, index) => (
							<Cell key={`cell-${index}`} fill={`url(#latencyGradient-${index})`} />
						))}
					</Bar>
				</BarChart>
			</ResponsiveContainer>
		</motion.div>
	);
}
