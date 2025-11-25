'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HeatmapCell {
	date: string;
	hour: number;
	count: number;
	severity: 'low' | 'medium' | 'high' | 'critical';
}

interface HeatmapProps {
	data: HeatmapCell[];
	days?: number;
}

const getIntensityColor = (severity: string, count: number) => {
	const intensity = Math.min(count / 50, 1);
	const opacity = Math.max(0.2, intensity);
	
	const colors = {
		low: 'bg-green-500',
		medium: 'bg-yellow-500',
		high: 'bg-orange-500',
		critical: 'bg-red-500'
	};
	
	return {
		className: colors[severity as keyof typeof colors] || colors.low,
		opacity: opacity
	};
};

export function FailureHeatmap({ data, days = 7 }: HeatmapProps) {
	const hours = Array.from({ length: 24 }, (_, i) => i);
	const dates = Array.from({ length: days }, (_, i) => {
		const date = new Date();
		date.setDate(date.getDate() - (days - 1 - i));
		return date.toISOString().split('T')[0];
	});

	const getCellData = (date: string, hour: number) => {
		return data.find(d => d.date === date && d.hour === hour) || null;
	};

	return (
		<div className="space-y-2">
			<div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
				<span>00:00</span>
				<div className="flex-1" />
				<span>12:00</span>
				<div className="flex-1" />
				<span>23:59</span>
			</div>
			<div className="flex gap-1">
				<div className="flex flex-col gap-1 text-xs text-muted-foreground pr-2">
					{dates.map(date => (
						<div key={date} className="h-3 flex items-center">
							{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
						</div>
					))}
				</div>
				<div className="flex-1 grid gap-1" style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}>
					{hours.map(hour => (
						<div key={hour} className="flex flex-col gap-1">
							{dates.map(date => {
								const cell = getCellData(date, hour);
								const colorInfo = cell ? getIntensityColor(cell.severity, cell.count) : null;
								return (
									<motion.div
										key={`${date}-${hour}`}
										initial={{ opacity: 0, scale: 0.8 }}
										animate={{ opacity: 1, scale: 1 }}
										transition={{ delay: (hour + dates.indexOf(date)) * 0.01 }}
										className={cn(
											'h-3 w-full rounded-sm border border-border/20',
											colorInfo ? colorInfo.className : 'bg-muted/10'
										)}
										style={{ opacity: colorInfo?.opacity || 0.1 }}
										title={cell ? `${cell.count} failures at ${hour}:00 on ${date}` : 'No failures'}
									/>
								);
							})}
						</div>
					))}
				</div>
			</div>
			<div className="flex items-center justify-end gap-4 mt-4 text-xs text-muted-foreground">
				<div className="flex items-center gap-2">
					<div className="h-3 w-3 rounded-sm bg-muted/10" />
					<span>None</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="h-3 w-3 rounded-sm bg-green-500/20" />
					<span>Low</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="h-3 w-3 rounded-sm bg-yellow-500/30" />
					<span>Medium</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="h-3 w-3 rounded-sm bg-orange-500/40" />
					<span>High</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="h-3 w-3 rounded-sm bg-red-500/50" />
					<span>Critical</span>
				</div>
			</div>
		</div>
	);
}
