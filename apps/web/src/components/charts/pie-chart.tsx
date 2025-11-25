'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface PieChartData {
	name: string;
	value: number;
	color?: string;
}

interface PieChartProps {
	data: PieChartData[];
	colors?: string[];
}

const DEFAULT_COLORS = [
	'hsl(142.1, 76.2%, 36.3%)',
	'hsl(0, 72.2%, 50.6%)',
	'hsl(47.9, 95.8%, 53.1%)',
	'hsl(280, 100%, 70%)',
	'hsl(210, 100%, 56%)',
];

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
	const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
	const x = cx + radius * Math.cos(-midAngle * RADIAN);
	const y = cy + radius * Math.sin(-midAngle * RADIAN);

	return percent > 0.05 ? (
		<text
			x={x}
			y={y}
			fill="white"
			textAnchor={x > cx ? 'start' : 'end'}
			dominantBaseline="central"
			fontSize={12}
			fontWeight={600}
		>
			{`${(percent * 100).toFixed(0)}%`}
		</text>
	) : null;
};

export function AnimatedPieChart({ data, colors = DEFAULT_COLORS }: PieChartProps) {
	const total = data.reduce((sum, entry) => sum + entry.value, 0);

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.9 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.6, delay: 0.2 }}
			className="h-full w-full"
		>
			<ResponsiveContainer width="100%" height="100%">
				<PieChart>
					<defs>
						{data.map((entry, index) => (
							<filter key={`glow-${index}`} id={`glow-${index}`}>
								<feGaussianBlur stdDeviation="4" result="coloredBlur"/>
								<feMerge>
									<feMergeNode in="coloredBlur"/>
									<feMergeNode in="SourceGraphic"/>
								</feMerge>
							</filter>
						))}
					</defs>
					<Pie
						data={data}
						cx="50%"
						cy="50%"
						labelLine={false}
						label={renderCustomLabel}
						outerRadius={100}
						innerRadius={55}
						fill="#8884d8"
						dataKey="value"
						animationBegin={0}
						animationDuration={1000}
						animationEasing="ease-out"
						paddingAngle={3}
					>
						{data.map((entry, index) => (
							<Cell
								key={`cell-${index}`}
								fill={entry.color || colors[index % colors.length]}
								filter={`url(#glow-${index})`}
								stroke="rgba(0, 0, 0, 0.3)"
								strokeWidth={2}
							/>
						))}
					</Pie>
					<Tooltip
						content={({ active, payload }) => {
							if (active && payload && payload.length) {
								const entry = payload[0];
								const percent = total > 0 ? ((entry.value as number / total) * 100).toFixed(1) : '0';
								return (
									<div className="glass-card rounded-lg border border-border/50 p-3 shadow-xl">
										<p className="text-sm font-semibold mb-1">{entry.name}</p>
										<p className="text-lg font-bold" style={{ color: entry.payload?.color || entry.color }}>
											{entry.value} ({percent}%)
										</p>
									</div>
								);
							}
							return null;
						}}
					/>
					<Legend
						wrapperStyle={{ 
							color: 'hsl(var(--foreground))',
							fontSize: '12px',
							fontWeight: 500,
						}}
						iconType="circle"
						iconSize={10}
						formatter={(value, entry: any) => (
							<span style={{ color: entry.color, marginLeft: '8px' }}>
								{value}
							</span>
						)}
					/>
				</PieChart>
			</ResponsiveContainer>
		</motion.div>
	);
}
