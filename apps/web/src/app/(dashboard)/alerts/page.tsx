'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { 
	Plus, 
	Bell, 
	AlertTriangle, 
	CheckCircle2, 
	Clock, 
	Activity,
	TrendingUp,
	Zap,
	Slack,
	Mail,
	Webhook as WebhookIcon,
	Settings,
	MessageSquare,
	Smartphone
} from 'lucide-react';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { fetchSparklineData } from '@/lib/mock/services/analytics';
import { Timestamp } from '@/components/ui/timestamp';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

interface Alert {
	id: string;
	name: string;
	condition: string;
	metric: string;
	threshold: number;
	status: 'active' | 'firing' | 'resolved';
	lastTriggered?: string;
	notifications: string[];
}

interface NotificationConfig {
	id: string;
	type: 'slack' | 'email' | 'webhook' | 'platform' | 'whatsapp';
	enabled: boolean;
	config: Record<string, any>;
}

const mockAlerts: Alert[] = [
	{
		id: '1',
		name: 'High Error Rate',
		condition: 'error_rate > 5%',
		metric: 'Error Rate',
		threshold: 5,
		status: 'firing',
		lastTriggered: new Date(Date.now() - 300000).toISOString(),
		notifications: ['slack', 'email']
	},
	{
		id: '2',
		name: 'Latency Spike',
		condition: 'p95_latency > 500ms',
		metric: 'P95 Latency',
		threshold: 500,
		status: 'active',
		notifications: ['email']
	},
	{
		id: '3',
		name: 'Service Down',
		condition: 'uptime < 99%',
		metric: 'Uptime',
		threshold: 99,
		status: 'resolved',
		lastTriggered: new Date(Date.now() - 3600000).toISOString(),
		notifications: ['slack', 'pagerduty']
	}
];

const notificationIcons: Record<string, any> = {
	slack: Slack,
	email: Mail,
	pagerduty: Bell,
	webhook: WebhookIcon,
	platform: Bell,
	whatsapp: MessageSquare
};

const notificationTypes = [
	{ value: 'slack', label: 'Slack', icon: Slack, description: 'Send alerts to Slack channels' },
	{ value: 'email', label: 'Email', icon: Mail, description: 'Send email notifications' },
	{ value: 'whatsapp', label: 'WhatsApp', icon: MessageSquare, description: 'Send WhatsApp messages' },
	{ value: 'webhook', label: 'Webhook', icon: WebhookIcon, description: 'Trigger custom webhooks' },
	{ value: 'platform', label: 'Platform', icon: Bell, description: 'In-app notifications' }
];

export default function AlertsPage() {
	const [alerts, setAlerts] = useState<Alert[]>([]);
	const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
	const [notificationConfigs, setNotificationConfigs] = useState<Record<string, NotificationConfig[]>>({});
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [open, setOpen] = useState(false);
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [loading, setLoading] = useState(true);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		// Initialize alerts only on client side to avoid hydration mismatch
		setAlerts(mockAlerts);
	}, []);

	useEffect(() => {
		if (!mounted) return;
		
		async function load() {
			const [alertsSparkline, activeSparkline, firingSparkline] = await Promise.all([
				fetchSparklineData('alerts', 24),
				fetchSparklineData('active', 24),
				fetchSparklineData('firing', 24)
			]);
			setSparklines({
				alerts: alertsSparkline,
				active: activeSparkline,
				firing: firingSparkline
			});
			
			// Load notification configs for each alert
			const configs: Record<string, NotificationConfig[]> = {};
			mockAlerts.forEach(alert => {
				configs[alert.id] = [
					{ id: '1', type: 'slack', enabled: alert.notifications.includes('slack'), config: { channel: '#alerts', webhook_url: '' } },
					{ id: '2', type: 'email', enabled: alert.notifications.includes('email'), config: { recipients: ['team@example.com'] } },
					{ id: '3', type: 'platform', enabled: true, config: {} },
					{ id: '4', type: 'whatsapp', enabled: false, config: { phone: '' } },
					{ id: '5', type: 'webhook', enabled: false, config: { url: '', method: 'POST' } }
				];
			});
			setNotificationConfigs(configs);
			setLoading(false);
		}
		load();
	}, [mounted]);

	const handleOpenSettings = (alert: Alert) => {
		setSelectedAlert(alert);
		setSettingsOpen(true);
	};

	const handleToggleNotification = async (alertId: string, notificationId: string) => {
		// This would call the backend API
		// For now, just update local state
		setNotificationConfigs(prev => ({
			...prev,
			[alertId]: prev[alertId].map(n => 
				n.id === notificationId ? { ...n, enabled: !n.enabled } : n
			)
		}));
	};

	const handleUpdateNotificationConfig = async (alertId: string, notificationId: string, config: Record<string, any>) => {
		// This would call the backend API
		// For now, just update local state
		setNotificationConfigs(prev => ({
			...prev,
			[alertId]: prev[alertId].map(n => 
				n.id === notificationId ? { ...n, config: { ...n.config, ...config } } : n
			)
		}));
	};

	const activeAlerts = alerts.filter(a => a.status === 'active').length;
	const firingAlerts = alerts.filter(a => a.status === 'firing').length;
	const resolvedAlerts = alerts.filter(a => a.status === 'resolved').length;

	const currentConfigs = selectedAlert ? notificationConfigs[selectedAlert.id] || [] : [];

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">Alerts</h1>
					<p className="text-muted-foreground text-lg mt-1">Configure and manage your alerting rules</p>
				</div>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
							<Plus className="h-4 w-4" />
							Create Alert
						</Button>
					</DialogTrigger>
					<DialogContent className="glass-card max-w-2xl">
						<DialogHeader>
							<DialogTitle>Create New Alert</DialogTitle>
							<DialogDescription>
								Configure an alert rule to monitor your infrastructure and get notified when thresholds are exceeded
							</DialogDescription>
						</DialogHeader>
						<div className="space-y-4 py-4">
							<div className="space-y-2">
								<Label htmlFor="name">Alert Name</Label>
								<Input id="name" placeholder="High Error Rate" />
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="metric">Metric</Label>
									<Select>
										<SelectTrigger>
											<SelectValue placeholder="Select metric" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="error_rate">Error Rate</SelectItem>
											<SelectItem value="latency">Latency</SelectItem>
											<SelectItem value="uptime">Uptime</SelectItem>
											<SelectItem value="throughput">Throughput</SelectItem>
										</SelectContent>
									</Select>
								</div>
								<div className="space-y-2">
									<Label htmlFor="condition">Condition</Label>
									<Select>
										<SelectTrigger>
											<SelectValue placeholder="Select condition" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="gt">Greater Than</SelectItem>
											<SelectItem value="lt">Less Than</SelectItem>
											<SelectItem value="eq">Equals</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>
							<div className="space-y-2">
								<Label htmlFor="threshold">Threshold</Label>
								<Input id="threshold" type="number" placeholder="5" />
							</div>
						</div>
						<DialogFooter>
							<Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
							<Button onClick={() => setOpen(false)}>Create Alert</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</motion.div>

			{/* Metrics */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
				className="grid gap-4 md:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Total Alerts"
					value={alerts.length}
					description="Configured alerts"
					sparklineData={sparklines.alerts}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Active"
					value={activeAlerts}
					change={{ value: 0, type: 'neutral' }}
					description="Monitoring"
					sparklineData={sparklines.active}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Firing"
					value={firingAlerts}
					change={{ value: 0, type: 'neutral' }}
					description="Requires attention"
					sparklineData={sparklines.firing}
					sparklineColor="#FF4444"
				/>
				<MetricCardEnhanced
					title="Resolved"
					value={resolvedAlerts}
					change={{ value: 0, type: 'neutral' }}
					description="Last 24h"
					sparklineData={sparklines.firing}
					sparklineColor="#8B5CF6"
				/>
			</motion.div>

			{/* Alerts Table */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
			>
				<Card>
					<CardHeader>
						<CardTitle>Alert Rules</CardTitle>
						<CardDescription>Manage your alerting configuration</CardDescription>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Name</TableHead>
									<TableHead>Condition</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Notifications</TableHead>
									<TableHead>Last Triggered</TableHead>
									<TableHead className="text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								<AnimatePresence>
									{alerts.map((alert, index) => (
										<motion.tr
											key={alert.id}
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0 }}
											transition={{ duration: 0.3, delay: index * 0.05 }}
										>
											<TableCell className="font-medium">{alert.name}</TableCell>
											<TableCell>
												<code className="text-xs bg-muted px-2 py-1 rounded">
													{alert.condition}
												</code>
											</TableCell>
											<TableCell>
												<Badge
													className={
														alert.status === 'firing'
															? 'bg-red-500/20 text-red-500 border-red-500/50'
															: alert.status === 'active'
															? 'bg-green-500/20 text-green-500 border-green-500/50'
															: 'bg-gray-500/20 text-gray-500 border-gray-500/50'
													}
												>
													{alert.status}
												</Badge>
											</TableCell>
											<TableCell>
												<div className="flex gap-1">
													{alert.notifications.map((notif) => {
														const Icon = notificationIcons[notif];
														return Icon ? (
															<Icon key={notif} className="h-4 w-4 text-muted-foreground" />
														) : null;
													})}
												</div>
											</TableCell>
											<TableCell>
												<Timestamp 
													isoString={alert.lastTriggered || ''} 
													className="text-sm text-muted-foreground"
													fallback="Never"
												/>
											</TableCell>
											<TableCell className="text-right">
												<Button 
													variant="ghost" 
													size="icon"
													onClick={() => handleOpenSettings(alert)}
												>
													<Settings className="h-4 w-4" />
												</Button>
											</TableCell>
										</motion.tr>
									))}
								</AnimatePresence>
							</TableBody>
						</Table>
					</CardContent>
				</Card>
			</motion.div>

			{/* Notification Settings Dialog */}
			<Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
				<DialogContent className="glass-card max-w-3xl max-h-[90vh] overflow-y-auto">
					<DialogHeader>
						<DialogTitle>Notification Settings</DialogTitle>
						<DialogDescription>
							Configure how you want to be notified when "{selectedAlert?.name}" is triggered
						</DialogDescription>
					</DialogHeader>
					
					<div className="space-y-6 py-4">
						{notificationTypes.map((notifType) => {
							const config = currentConfigs.find(c => c.type === notifType.type);
							const Icon = notifType.icon;
							const isEnabled = config?.enabled || false;
							
							return (
								<motion.div
									key={notifType.value}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									className="space-y-4"
								>
									<div className="flex items-center justify-between p-4 rounded-lg border border-border/50 glass-light">
										<div className="flex items-center gap-4 flex-1">
											<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
												<Icon className="h-5 w-5 text-primary" />
											</div>
											<div className="flex-1">
												<div className="flex items-center gap-2">
													<h4 className="font-medium">{notifType.label}</h4>
													{isEnabled && (
														<Badge className="bg-green-500/20 text-green-500 border-green-500/50 text-xs">
															Enabled
														</Badge>
													)}
												</div>
												<p className="text-sm text-muted-foreground">{notifType.description}</p>
											</div>
											<Switch
												checked={isEnabled}
												onCheckedChange={() => {
													if (selectedAlert) {
														handleToggleNotification(selectedAlert.id, config?.id || '');
													}
												}}
											/>
										</div>
									</div>

									{isEnabled && (
										<motion.div
											initial={{ opacity: 0, height: 0 }}
											animate={{ opacity: 1, height: 'auto' }}
											exit={{ opacity: 0, height: 0 }}
											className="ml-14 space-y-4 p-4 rounded-lg border border-border/50 bg-muted/30"
										>
											{notifType.value === 'slack' && (
												<div className="space-y-3">
													<div className="space-y-2">
														<Label htmlFor="slack-channel">Channel</Label>
														<Input 
															id="slack-channel" 
															placeholder="#alerts"
															value={config?.config?.channel || ''}
															onChange={(e) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { channel: e.target.value });
																}
															}}
														/>
													</div>
													<div className="space-y-2">
														<Label htmlFor="slack-webhook">Webhook URL</Label>
														<Input 
															id="slack-webhook" 
															type="url"
															placeholder="https://hooks.slack.com/services/..."
															value={config?.config?.webhook_url || ''}
															onChange={(e) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { webhook_url: e.target.value });
																}
															}}
														/>
													</div>
												</div>
											)}

											{notifType.value === 'email' && (
												<div className="space-y-3">
													<div className="space-y-2">
														<Label htmlFor="email-recipients">Recipients</Label>
														<Input 
															id="email-recipients" 
															placeholder="team@example.com, admin@example.com"
															value={config?.config?.recipients?.join(', ') || ''}
															onChange={(e) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { 
																		recipients: e.target.value.split(',').map(r => r.trim()) 
																	});
																}
															}}
														/>
														<p className="text-xs text-muted-foreground">
															Separate multiple emails with commas
														</p>
													</div>
												</div>
											)}

											{notifType.value === 'whatsapp' && (
												<div className="space-y-3">
													<div className="space-y-2">
														<Label htmlFor="whatsapp-phone">Phone Number</Label>
														<Input 
															id="whatsapp-phone" 
															placeholder="+5511999999999"
															value={config?.config?.phone || ''}
															onChange={(e) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { phone: e.target.value });
																}
															}}
														/>
														<p className="text-xs text-muted-foreground">
															Include country code (e.g., +55 for Brazil)
														</p>
													</div>
												</div>
											)}

											{notifType.value === 'webhook' && (
												<div className="space-y-3">
													<div className="space-y-2">
														<Label htmlFor="webhook-url">Webhook URL</Label>
														<Input 
															id="webhook-url" 
															type="url"
															placeholder="https://api.example.com/webhook"
															value={config?.config?.url || ''}
															onChange={(e) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { url: e.target.value });
																}
															}}
														/>
													</div>
													<div className="space-y-2">
														<Label htmlFor="webhook-method">HTTP Method</Label>
														<Select 
															value={config?.config?.method || 'POST'}
															onValueChange={(value) => {
																if (selectedAlert && config) {
																	handleUpdateNotificationConfig(selectedAlert.id, config.id, { method: value });
																}
															}}
														>
															<SelectTrigger>
																<SelectValue />
															</SelectTrigger>
															<SelectContent>
																<SelectItem value="POST">POST</SelectItem>
																<SelectItem value="PUT">PUT</SelectItem>
																<SelectItem value="PATCH">PATCH</SelectItem>
															</SelectContent>
														</Select>
													</div>
												</div>
											)}

											{notifType.value === 'platform' && (
												<div className="space-y-3">
													<p className="text-sm text-muted-foreground">
														Platform notifications are always enabled. You'll receive in-app alerts and see them in your notification center.
													</p>
												</div>
											)}
										</motion.div>
									)}
								</motion.div>
							);
						})}
					</div>

					<Separator />

					<DialogFooter>
						<Button variant="outline" onClick={() => setSettingsOpen(false)}>
							Cancel
						</Button>
						<Button 
							onClick={() => {
								// This would call the backend API to save all notification configs
								// POST /api/v1/alerts/{alertId}/notifications
								setSettingsOpen(false);
							}}
							className="gap-2"
						>
							Save Changes
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
