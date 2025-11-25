'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';

interface DataPoint {
	time: string;
	[key: string]: string | number;
}

interface AreaChartProps {
	data: DataPoint[];
	dataKey: string;
	color?: string;
	gradientId?: string;
	showReferenceLine?: boolean;
}

export function AnimatedAreaChart({ 
	data, 
	dataKey, 
	color = 'hsl(217.2, 91.2%, 59.8%)', 
	gradientId = 'gradient',
	showReferenceLine = false
}: AreaChartProps) {
	const maxValue = Math.max(...data.map(d => Number(d[dataKey])));
	const avgValue = data.reduce((sum, d) => sum + Number(d[dataKey]), 0) / data.length;

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.95 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.6, delay: 0.2 }}
			className="h-full w-full"
		>
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart 
					data={data} 
					margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
				>
					<defs>
						<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor={color} stopOpacity={0.8} />
							<stop offset="50%" stopColor={color} stopOpacity={0.4} />
							<stop offset="100%" stopColor={color} stopOpacity={0.05} />
						</linearGradient>
						<filter id="glow">
							<feGaussianBlur stdDeviation="3" result="coloredBlur"/>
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
						dataKey="time"
						tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 500 }}
						stroke="rgba(255, 255, 255, 0.05)"
						tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
						tickFormatter={(value) => {
							const date = new Date(value);
							return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
						}}
						axisLine={false}
					/>
					<YAxis
						tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 500 }}
						stroke="rgba(255, 255, 255, 0.05)"
						tickLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
						axisLine={false}
						width={50}
					/>
					{showReferenceLine && (
						<ReferenceLine 
							y={avgValue} 
							stroke="rgba(255, 255, 255, 0.2)" 
							strokeDasharray="5 5"
							label={{ value: 'Avg', position: 'right', fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
						/>
					)}
					<Tooltip
						content={({ active, payload }) => {
							if (active && payload && payload.length) {
								return (
									<div className="glass-card rounded-lg border border-border/50 p-3 shadow-xl">
										<p className="text-xs text-muted-foreground mb-1">
											{new Date(payload[0].payload.time).toLocaleTimeString('en-US', {
												hour: '2-digit',
												minute: '2-digit',
												second: '2-digit',
											})}
										</p>
										<p className="text-lg font-bold text-foreground">
											{payload[0].value?.toLocaleString()}
										</p>
									</div>
								);
							}
							return null;
						}}
						cursor={{ stroke: color, strokeWidth: 2, strokeDasharray: '5 5', opacity: 0.5 }}
					/>
					<Area
						type="monotone"
						dataKey={dataKey}
						stroke={color}
						strokeWidth={3}
						fill={`url(#${gradientId})`}
						animationDuration={1200}
						animationEasing="ease-out"
						filter="url(#glow)"
						dot={false}
						activeDot={{ 
							r: 6, 
							fill: color, 
							stroke: 'rgba(255, 255, 255, 0.8)', 
							strokeWidth: 2,
							filter: 'drop-shadow(0 0 6px ' + color + ')'
						}}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</motion.div>
	);
}
