'use client';

import { useEffect, useState } from 'react';
import { Bell, Search, Sparkles, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';
import { getCurrentUser } from '@/lib/mock/services/auth';
import type { User } from '@/lib/mock/services/auth';
import Link from 'next/link';

export function Topbar() {
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {
		async function load() {
			const currentUser = await getCurrentUser();
			setUser(currentUser);
		}
		load();
	}, []);

	return (
		<header 
			className="sticky top-0 z-30 flex h-16 items-center gap-4 glass border-b border-border/50 backdrop-blur-xl" 
			style={{ paddingLeft: '24px', paddingRight: '24px', margin: 0 }}
		>
			<div className="flex flex-1 items-center gap-4">
				<div className="relative flex-1 max-w-xl">
					<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
					<Input
						type="search"
						placeholder="Search projects, events, endpoints..."
						className="pl-10 h-10 glass-light border-border/50 focus:border-primary/50 transition-colors w-full"
					/>
				</div>
			</div>

			<div className="flex items-center gap-2">
				<Button variant="ghost" size="icon" className="relative hover:bg-accent/50">
					<Bell className="h-5 w-5" />
					<span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
				</Button>
				<motion.div
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					<Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20">
						<Sparkles className="h-4 w-4" />
						Upgrade
					</Button>
				</motion.div>
				{user && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="ghost" className="flex items-center gap-2 h-auto px-2 py-1.5 hover:bg-accent/50">
								<Avatar src={user.avatar} name={user.name} size="sm" />
								<span className="hidden md:block text-sm font-medium">{user.name}</span>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-56">
							<DropdownMenuLabel>
								<div className="flex flex-col space-y-1">
									<p className="text-sm font-medium">{user.name}</p>
									<p className="text-xs text-muted-foreground">{user.email}</p>
								</div>
							</DropdownMenuLabel>
							<DropdownMenuSeparator />
							<DropdownMenuItem asChild>
								<Link href="/settings" className="flex items-center cursor-pointer">
									<Settings className="h-4 w-4 mr-2" />
									Settings
								</Link>
							</DropdownMenuItem>
							<DropdownMenuSeparator />
							<DropdownMenuItem className="text-destructive focus:text-destructive">
								<LogOut className="h-4 w-4 mr-2" />
								Log out
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)}
			</div>
		</header>
	);
}
