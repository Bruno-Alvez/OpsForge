'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CodeEditorViewer } from '@/components/json-viewer/code-editor';
import { Search, Filter, Download, RefreshCw, AlertCircle, Info, XCircle, CheckCircle2 } from 'lucide-react';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

interface LogEntry {
	id: string;
	timestamp: string;
	level: 'debug' | 'info' | 'warn' | 'error';
	message: string;
	service: string;
	traceId?: string;
	metadata?: Record<string, any>;
}

const mockLogs: LogEntry[] = [
	{
		id: '1',
		timestamp: new Date(Date.now() - 30000).toISOString(),
		level: 'error',
		message: 'Failed to deliver webhook: Connection timeout',
		service: 'webhook-worker',
		traceId: 'trace-abc123',
		metadata: { endpoint: '/api/webhook', attempt: 3 }
	},
	{
		id: '2',
		timestamp: new Date(Date.now() - 60000).toISOString(),
		level: 'info',
		message: 'Webhook delivered successfully',
		service: 'webhook-worker',
		traceId: 'trace-def456',
		metadata: { endpoint: '/api/webhook', status: 200 }
	},
	{
		id: '3',
		timestamp: new Date(Date.now() - 120000).toISOString(),
		level: 'warn',
		message: 'High latency detected: 850ms',
		service: 'api',
		traceId: 'trace-ghi789',
		metadata: { endpoint: '/api/users', latency: 850 }
	},
	{
		id: '4',
		timestamp: new Date(Date.now() - 180000).toISOString(),
		level: 'info',
		message: 'Health check passed',
		service: 'monitor',
		metadata: { service: 'aws-ec2', region: 'us-east-1' }
	},
	{
		id: '5',
		timestamp: new Date(Date.now() - 240000).toISOString(),
		level: 'error',
		message: 'Database connection pool exhausted',
		service: 'api',
		traceId: 'trace-jkl012',
		metadata: { poolSize: 100, active: 100 }
	}
];

const levelIcons = {
	debug: Info,
	info: Info,
	warn: AlertCircle,
	error: XCircle
};

const levelColors = {
	debug: 'text-blue-500 bg-blue-500/20 border-blue-500/50',
	info: 'text-green-500 bg-green-500/20 border-green-500/50',
	warn: 'text-yellow-500 bg-yellow-500/20 border-yellow-500/50',
	error: 'text-red-500 bg-red-500/20 border-red-500/50'
};

export default function LogsPage() {
	const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
	const [searchQuery, setSearchQuery] = useState('');
	const [levelFilter, setLevelFilter] = useState<string>('all');
	const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
	const [autoRefresh, setAutoRefresh] = useState(false);

	useEffect(() => {
		if (autoRefresh) {
			const interval = setInterval(() => {
				// Simulate new logs
				const newLog: LogEntry = {
					id: Math.random().toString(),
					timestamp: new Date().toISOString(),
					level: ['info', 'warn', 'error'][Math.floor(Math.random() * 3)] as any,
					message: 'New log entry',
					service: 'api',
					metadata: {}
				};
				setLogs(prev => [newLog, ...prev].slice(0, 100));
			}, 5000);
			return () => clearInterval(interval);
		}
	}, [autoRefresh]);

	const filteredLogs = logs.filter(log => {
		const matchesSearch = searchQuery === '' || 
			log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
			log.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
			log.traceId?.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
		return matchesSearch && matchesLevel;
	});

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">Logs</h1>
					<p className="text-muted-foreground text-lg mt-1">Search and analyze your application logs</p>
				</div>
				<div className="flex items-center gap-2">
					<Button 
						variant="outline" 
						size="icon"
						onClick={() => setAutoRefresh(!autoRefresh)}
						className={autoRefresh ? 'bg-primary/10 border-primary/50' : ''}
					>
						<RefreshCw className={`h-4 w-4 ${autoRefresh ? 'animate-spin' : ''}`} />
					</Button>
					<Button variant="outline" className="gap-2">
						<Download className="h-4 w-4" />
						Export
					</Button>
				</div>
			</motion.div>

			{/* Filters */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
			>
				<Card>
					<CardContent className="p-4">
						<div className="flex items-center gap-4">
							<div className="relative flex-1">
								<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
								<Input
									placeholder="Search logs by message, service, or trace ID..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="pl-10 glass-light"
								/>
							</div>
							<Select value={levelFilter} onValueChange={setLevelFilter}>
								<SelectTrigger className="w-[180px]">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All Levels</SelectItem>
									<SelectItem value="debug">Debug</SelectItem>
									<SelectItem value="info">Info</SelectItem>
									<SelectItem value="warn">Warn</SelectItem>
									<SelectItem value="error">Error</SelectItem>
								</SelectContent>
							</Select>
							<Button variant="outline" className="gap-2">
								<Filter className="h-4 w-4" />
								More Filters
							</Button>
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* Logs Table */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
			>
				<Card>
					<CardHeader>
						<CardTitle>Log Entries</CardTitle>
						<CardDescription>
							{filteredLogs.length} {filteredLogs.length === 1 ? 'entry' : 'entries'} found
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-[180px]">Timestamp</TableHead>
									<TableHead className="w-[100px]">Level</TableHead>
									<TableHead>Service</TableHead>
									<TableHead>Message</TableHead>
									<TableHead className="w-[150px]">Trace ID</TableHead>
									<TableHead className="w-[100px] text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								<AnimatePresence>
									{filteredLogs.map((log, index) => {
										const Icon = levelIcons[log.level];
										return (
											<motion.tr
												key={log.id}
												initial={{ opacity: 0, y: 10 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0 }}
												transition={{ duration: 0.2, delay: index * 0.02 }}
												className="cursor-pointer hover:bg-accent/50"
												onClick={() => setSelectedLog(log)}
											>
												<TableCell className="font-mono text-xs text-muted-foreground">
													{new Date(log.timestamp).toLocaleString()}
												</TableCell>
												<TableCell>
													<Badge className={levelColors[log.level]}>
														<Icon className="h-3 w-3 mr-1" />
														{log.level}
													</Badge>
												</TableCell>
												<TableCell className="font-medium">{log.service}</TableCell>
												<TableCell className="max-w-md truncate">{log.message}</TableCell>
												<TableCell>
													{log.traceId ? (
														<code className="text-xs bg-muted px-2 py-1 rounded">
															{log.traceId}
														</code>
													) : (
														<span className="text-muted-foreground text-xs">—</span>
													)}
												</TableCell>
												<TableCell className="text-right">
													<Button variant="ghost" size="sm">View</Button>
												</TableCell>
											</motion.tr>
										);
									})}
								</AnimatePresence>
							</TableBody>
						</Table>
					</CardContent>
				</Card>
			</motion.div>

			{/* Log Detail Dialog */}
			<Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
				<DialogContent className="glass-card max-w-4xl max-h-[90vh] overflow-y-auto">
					{selectedLog && (
						<>
							<DialogHeader>
								<DialogTitle>Log Entry Details</DialogTitle>
								<DialogDescription>
									{selectedLog.service} • {new Date(selectedLog.timestamp).toLocaleString()}
								</DialogDescription>
							</DialogHeader>
							<div className="space-y-4">
								<div className="grid grid-cols-2 gap-4">
									<div>
										<p className="text-sm text-muted-foreground mb-1">Level</p>
										<Badge className={levelColors[selectedLog.level]}>
											{selectedLog.level}
										</Badge>
									</div>
									<div>
										<p className="text-sm text-muted-foreground mb-1">Service</p>
										<p className="font-medium">{selectedLog.service}</p>
									</div>
									{selectedLog.traceId && (
										<div>
											<p className="text-sm text-muted-foreground mb-1">Trace ID</p>
											<code className="text-xs bg-muted px-2 py-1 rounded">
												{selectedLog.traceId}
											</code>
										</div>
									)}
									<div>
										<p className="text-sm text-muted-foreground mb-1">Timestamp</p>
										<p className="font-mono text-xs">{selectedLog.timestamp}</p>
									</div>
								</div>
								<div>
									<p className="text-sm text-muted-foreground mb-2">Message</p>
									<p className="font-medium">{selectedLog.message}</p>
								</div>
								{selectedLog.metadata && (
									<div>
										<p className="text-sm text-muted-foreground mb-2">Metadata</p>
										<CodeEditorViewer 
											data={selectedLog.metadata} 
											readOnly 
											height="200px"
										/>
									</div>
								)}
							</div>
							<DialogFooter>
								<Button variant="outline" onClick={() => setSelectedLog(null)}>Close</Button>
								<Button>View Trace</Button>
							</DialogFooter>
						</>
					)}
				</DialogContent>
			</Dialog>
		</div>
	);
}

