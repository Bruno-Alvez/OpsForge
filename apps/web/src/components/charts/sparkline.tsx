'use client';

import { LineChart, Line, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { motion } from 'framer-motion';

interface SparklineProps {
	data: Array<{ time: string; value: number }>;
	color?: string;
	height?: number;
	fill?: boolean;
}

export function Sparkline({ data, color = 'hsl(var(--primary))', height = 40, fill = false }: SparklineProps) {
	if (fill) {
		return (
			<ResponsiveContainer width="100%" height={height}>
				<AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
					<defs>
						<linearGradient id={`sparkline-gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor={color} stopOpacity={0.5} />
							<stop offset="50%" stopColor={color} stopOpacity={0.2} />
							<stop offset="100%" stopColor={color} stopOpacity={0} />
						</linearGradient>
					</defs>
					<Area
						type="monotone"
						dataKey="value"
						stroke={color}
						strokeWidth={2.5}
						fill={`url(#sparkline-gradient-${color})`}
						dot={false}
						animationDuration={1000}
					/>
				</AreaChart>
			</ResponsiveContainer>
		);
	}

	return (
		<ResponsiveContainer width="100%" height={height}>
			<LineChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
				<Line
					type="monotone"
					dataKey="value"
					stroke={color}
					strokeWidth={2}
					dot={false}
					animationDuration={1000}
				/>
			</LineChart>
		</ResponsiveContainer>
	);
}

