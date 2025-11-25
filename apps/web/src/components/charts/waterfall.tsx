'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface WaterfallStage {
	stage: string;
	startTime: number;
	duration: number;
	status: 'success' | 'error' | 'timeout';
}

interface WaterfallProps {
	data: WaterfallStage[];
	totalDuration: number;
}

export function RequestWaterfall({ data, totalDuration }: WaterfallProps) {
	const maxTime = Math.max(...data.map(d => d.startTime + d.duration), totalDuration);
	const scale = 100 / maxTime;

	return (
		<div className="space-y-2">
			{data.map((stage, index) => {
				const left = (stage.startTime / maxTime) * 100;
				const width = (stage.duration / maxTime) * 100;
				const statusColor = {
					success: 'bg-green-500',
					error: 'bg-red-500',
					timeout: 'bg-yellow-500'
				}[stage.status];

				return (
					<motion.div
						key={stage.stage}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: index * 0.1 }}
						className="flex items-center gap-4"
					>
						<div className="w-32 text-sm text-muted-foreground">{stage.stage}</div>
						<div className="flex-1 relative h-8 bg-muted/20 rounded overflow-hidden">
							<motion.div
								initial={{ width: 0 }}
								animate={{ width: `${width}%` }}
								transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
								className={cn('h-full', statusColor)}
								style={{ marginLeft: `${left}%` }}
							/>
							<div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-foreground/60">
								{stage.duration}ms
							</div>
						</div>
					</motion.div>
				);
			})}
			<div className="flex items-center gap-4 pt-2 border-t border-border/50">
				<div className="w-32 text-sm font-medium">Total</div>
				<div className="flex-1 text-sm font-mono text-muted-foreground">{totalDuration}ms</div>
			</div>
		</div>
	);
}

