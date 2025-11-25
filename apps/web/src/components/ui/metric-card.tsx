'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from './card';
import { cn } from '@/lib/utils';

interface MetricCardProps {
	title: string;
	value: string | number;
	change?: {
		value: number;
		type: 'increase' | 'decrease' | 'neutral';
	};
	icon?: LucideIcon;
	iconColor?: string;
	description?: string;
	className?: string;
}

export function MetricCard({
	title,
	value,
	change,
	icon: Icon,
	iconColor = 'text-primary',
	description,
	className,
}: MetricCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -4, transition: { duration: 0.2 } }}
			className={cn('group', className)}
		>
			<Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
				<CardContent className="p-6">
					<div className="flex items-start justify-between">
						<div className="space-y-2 flex-1">
							<p className="text-sm font-medium text-muted-foreground">{title}</p>
							<div className="flex items-baseline gap-2">
								<p className="text-3xl font-bold tracking-tight">{value}</p>
								{change && (
									<span
										className={cn(
											'text-sm font-medium flex items-center gap-1',
											change.type === 'increase' && 'text-green-500',
											change.type === 'decrease' && 'text-red-500',
											change.type === 'neutral' && 'text-muted-foreground'
										)}
									>
										{change.type === 'increase' ? '↑' : change.type === 'decrease' ? '↓' : '→'}{' '}
										{Math.abs(change.value)}%
									</span>
								)}
							</div>
							{description && <p className="text-xs text-muted-foreground">{description}</p>}
						</div>
						{Icon && (
							<div className={cn('p-2.5 rounded-lg bg-primary/10 opacity-40 group-hover:opacity-60 transition-opacity', iconColor)}>
								<Icon className="h-4 w-4" />
							</div>
						)}
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
}
