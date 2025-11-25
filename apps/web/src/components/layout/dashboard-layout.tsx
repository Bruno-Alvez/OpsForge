'use client';

import { motion } from 'framer-motion';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex h-screen overflow-hidden relative" style={{ margin: 0, padding: 0, width: '100%' }}>
			<Sidebar />
			<div 
				className="flex flex-1 flex-col relative z-10" 
				style={{ 
					marginLeft: '256px', 
					width: 'calc(100% - 256px)', 
					margin: 0,
					padding: 0,
					left: 0
				}}
			>
				<Topbar />
				<motion.main
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
					className="flex-1 overflow-y-auto relative z-10"
					style={{ margin: 0, padding: 0, width: '100%' }}
				>
					<div style={{ padding: '24px', paddingLeft: '24px', margin: 0 }}>
						{children}
					</div>
				</motion.main>
			</div>
		</div>
	);
}
