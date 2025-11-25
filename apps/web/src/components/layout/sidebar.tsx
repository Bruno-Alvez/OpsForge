'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, FolderKanban, Settings, Server, Bell, Target, Webhook, BarChart3, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';

const navigation = [
	{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
	{ name: 'Infrastructure', href: '/infrastructure', icon: Server },
	{ name: 'Projects', href: '/projects', icon: FolderKanban },
	{ name: 'Webhooks', href: '/webhooks', icon: Webhook },
	{ name: 'Alerts', href: '/alerts', icon: Bell },
	{ name: 'SLO Tracking', href: '/slo', icon: Target },
	{ name: 'Analytics', href: '/analytics', icon: BarChart3 },
	{ name: 'Logs', href: '/logs', icon: FileText },
	{ name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
	const pathname = usePathname();

	return (
		<motion.aside
			initial={{ x: -100, opacity: 0 }}
			animate={{ x: 0, opacity: 1 }}
			transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
			className="fixed left-0 top-0 z-40 h-screen glass border-r border-border/50 shadow-2xl"
			style={{ width: '256px', flexShrink: 0 }}
		>
			<div className="flex h-full flex-col">
				<div className="flex h-20 items-center border-b border-border/50 px-6">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg shadow-primary/20 border border-primary/30">
							<Logo size={28} animated={true} />
						</div>
						<div>
							<span className="text-lg font-bold tracking-tight">OpsForge</span>
							<p className="text-xs text-muted-foreground">Webhook Platform</p>
						</div>
					</div>
				</div>

				<nav className="flex-1 space-y-2 px-4 py-6">
					{navigation.map((item, index) => {
						const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
						return (
							<motion.div
								key={item.href}
								initial={{ x: -20, opacity: 0 }}
								animate={{ x: 0, opacity: 1 }}
								transition={{ delay: index * 0.1 + 0.2, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
							>
								<Link
									href={item.href}
									className={cn(
										'group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
										isActive
											? 'bg-primary/10 text-primary shadow-lg shadow-primary/10'
											: 'text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground'
									)}
								>
									{isActive && (
										<motion.div
											layoutId="activeTab"
											className="absolute inset-0 rounded-xl bg-primary/10"
											transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
										/>
									)}
									<item.icon className={cn('relative z-10 h-5 w-5', isActive && 'text-primary')} />
									<span className="relative z-10">{item.name}</span>
								</Link>
							</motion.div>
						);
					})}
				</nav>

				<div className="border-t border-border/50 p-4">
					<div className="glass-light rounded-xl p-4">
						<p className="text-xs font-medium mb-1">Platform Status</p>
						<div className="flex items-center gap-2">
							<div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
							<p className="text-xs text-muted-foreground">All systems operational</p>
						</div>
					</div>
				</div>
			</div>
		</motion.aside>
	);
}
