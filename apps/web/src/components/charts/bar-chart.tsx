'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { motion } from 'framer-motion';

interface DataPoint {
	name: string;
	[key: string]: string | number;
}

interface BarChartProps {
	data: DataPoint[];
	dataKeys?: string[];
	colors?: string[];
}

const DEFAULT_COLORS = [
	'hsl(142.1, 76.2%, 36.3%)',
	'hsl(0, 72.2%, 50.6%)',
	'hsl(280, 100%, 70%)',
];

export function AnimatedBarChart({ data, dataKeys, colors = DEFAULT_COLORS }: BarChartProps) {
	// Auto-detect dataKeys if not provided
	const detectedKeys = dataKeys || (data.length > 0 ? Object.keys(data[0]).filter(key => key !== 'name') : ['value']);
	const keys = detectedKeys.length > 0 ? detectedKeys : ['value'];

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, delay: 0.2 }}
			className="h-full w-full"
		>
			<ResponsiveContainer width="100%" height="100%">
				<BarChart 
					data={data} 
					margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
					barCategoryGap="20%"
				>
					<defs>
						{keys.map((key, index) => (
							<linearGradient key={key} id={`barGradient-${index}`} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor={colors[index % colors.length]} stopOpacity={0.9} />
								<stop offset="100%" stopColor={colors[index % colors.length]} stopOpacity={0.5} />
							</linearGradient>
						))}
						<filter id="barGlow">
							<feGaussianBlur stdDeviation="2" result="coloredBlur"/>
							<feMerge>
								<feMergeNode in="coloredBlur"/>
								<feMergeNode in="SourceGraphic"/>
							</feMerge>
						</filter>
					</defs>
					<CartesianGrid 
						strokeDasharray="3 3" 
						stroke="rgba(255, 255, 255, 0.08)" 
						opacity={0.5}
						vertical={false}
					/>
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
						width={60}
					/>
					<Tooltip
						content={({ active, payload }) => {
							if (active && payload && payload.length) {
								return (
									<div className="glass-card rounded-lg border border-border/50 p-3 shadow-xl min-w-[180px]">
										<p className="text-xs text-muted-foreground mb-2 font-medium">
											{payload[0].payload.name}
										</p>
										{payload.map((entry: any, index: number) => (
											<div key={index} className="flex items-center justify-between gap-4 mb-1">
												<div className="flex items-center gap-2">
													<div 
														className="h-2 w-2 rounded-full" 
														style={{ backgroundColor: entry.color }}
													/>
													<span className="text-xs text-muted-foreground">{entry.dataKey}</span>
												</div>
												<span className="text-sm font-bold">{entry.value?.toLocaleString()}</span>
											</div>
										))}
									</div>
								);
							}
							return null;
						}}
						cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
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
					{keys.map((key, index) => (
						<Bar
							key={key}
							dataKey={key}
							fill={`url(#barGradient-${index})`}
							radius={[8, 8, 0, 0]}
							animationDuration={1000}
							animationEasing="ease-out"
							filter="url(#barGlow)"
							stroke={colors[index % colors.length]}
							strokeWidth={1}
						>
							{data.map((entry, entryIndex) => (
								<Cell 
									key={`cell-${entryIndex}`} 
									fill={`url(#barGradient-${index})`}
								/>
							))}
						</Bar>
					))}
				</BarChart>
			</ResponsiveContainer>
		</motion.div>
	);
}
