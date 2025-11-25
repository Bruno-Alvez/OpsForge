'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
	Plus, 
	Webhook, 
	Play, 
	Code, 
	Settings, 
	ArrowRight,
	Zap,
	Clock,
	Repeat,
	Shield,
	TestTube,
	Save,
	Trash2
} from 'lucide-react';
import { CodeEditorViewer } from '@/components/json-viewer/code-editor';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { fetchSparklineData } from '@/lib/mock/services/analytics';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

interface WebhookConfig {
	id: string;
	name: string;
	url: string;
	method: string;
	headers: Record<string, string>;
	retryPolicy: {
		maxAttempts: number;
		backoffType: 'exponential' | 'linear' | 'fixed';
		initialDelay: number;
	};
	enabled: boolean;
	transform?: string;
}

const mockWebhooks: WebhookConfig[] = [
	{
		id: '1',
		name: 'Production Webhook',
		url: 'https://api.example.com/webhooks/events',
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'Authorization': 'Bearer ***'
		},
		retryPolicy: {
			maxAttempts: 3,
			backoffType: 'exponential',
			initialDelay: 1000
		},
		enabled: true
	},
	{
		id: '2',
		name: 'Staging Webhook',
		url: 'https://staging.example.com/webhooks',
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		retryPolicy: {
			maxAttempts: 5,
			backoffType: 'linear',
			initialDelay: 500
		},
		enabled: true,
		transform: 'payload.data'
	}
];

const samplePayload = {
	event: 'user.created',
	timestamp: '2024-01-15T10:30:00Z',
	data: {
		id: '123',
		email: 'user@example.com',
		name: 'John Doe'
	}
};

export default function WebhooksPage() {
	const [webhooks, setWebhooks] = useState<WebhookConfig[]>(mockWebhooks);
	const [selectedWebhook, setSelectedWebhook] = useState<WebhookConfig | null>(null);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [open, setOpen] = useState(false);
	const [testOpen, setTestOpen] = useState(false);
	const [testResult, setTestResult] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			const [webhooksSparkline, successSparkline, failedSparkline] = await Promise.all([
				fetchSparklineData('webhooks', 24),
				fetchSparklineData('success', 24),
				fetchSparklineData('failed', 24)
			]);
			setSparklines({
				webhooks: webhooksSparkline,
				success: successSparkline,
				failed: failedSparkline
			});
			setLoading(false);
		}
		load();
	}, []);

	const handleTest = async (webhook: WebhookConfig) => {
		setTestOpen(true);
		setTestResult(null);
		// Simulate API call
		await new Promise(resolve => setTimeout(resolve, 1500));
		setTestResult({
			status: 200,
			statusText: 'OK',
			headers: {
				'content-type': 'application/json'
			},
			body: { success: true, message: 'Webhook delivered successfully' },
			latency: 145
		});
	};

	const totalWebhooks = webhooks.length;
	const enabledWebhooks = webhooks.filter(w => w.enabled).length;
	const successRate = 98.5;

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">Webhooks</h1>
					<p className="text-muted-foreground text-lg mt-1">Manage and configure your webhook endpoints</p>
				</div>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
							<Plus className="h-4 w-4" />
							Create Webhook
						</Button>
					</DialogTrigger>
					<DialogContent className="glass-card max-w-3xl max-h-[90vh] overflow-y-auto">
						<DialogHeader>
							<DialogTitle>Create New Webhook</DialogTitle>
							<DialogDescription>
								Configure a new webhook endpoint with custom headers, retry policies, and transformations
							</DialogDescription>
						</DialogHeader>
						<Tabs defaultValue="basic" className="w-full">
							<TabsList className="grid w-full grid-cols-4">
								<TabsTrigger value="basic">Basic</TabsTrigger>
								<TabsTrigger value="headers">Headers</TabsTrigger>
								<TabsTrigger value="retry">Retry</TabsTrigger>
								<TabsTrigger value="transform">Transform</TabsTrigger>
							</TabsList>
							<TabsContent value="basic" className="space-y-4 mt-4">
								<div className="space-y-2">
									<Label htmlFor="name">Webhook Name</Label>
									<Input id="name" placeholder="Production Webhook" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="url">Endpoint URL</Label>
									<Input id="url" type="url" placeholder="https://api.example.com/webhook" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="method">HTTP Method</Label>
									<Select>
										<SelectTrigger>
											<SelectValue placeholder="POST" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="POST">POST</SelectItem>
											<SelectItem value="PUT">PUT</SelectItem>
											<SelectItem value="PATCH">PATCH</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</TabsContent>
							<TabsContent value="headers" className="space-y-4 mt-4">
								<div className="space-y-2">
									<Label>Custom Headers</Label>
									<div className="space-y-2">
										<div className="flex gap-2">
											<Input placeholder="Header name" />
											<Input placeholder="Header value" />
											<Button variant="ghost" size="icon">
												<Trash2 className="h-4 w-4" />
											</Button>
										</div>
									</div>
									<Button variant="outline" size="sm" className="w-full">
										<Plus className="h-4 w-4 mr-2" />
										Add Header
									</Button>
								</div>
							</TabsContent>
							<TabsContent value="retry" className="space-y-4 mt-4">
								<div className="grid grid-cols-2 gap-4">
									<div className="space-y-2">
										<Label htmlFor="maxAttempts">Max Attempts</Label>
										<Input id="maxAttempts" type="number" defaultValue="3" />
									</div>
									<div className="space-y-2">
										<Label htmlFor="backoffType">Backoff Type</Label>
										<Select>
											<SelectTrigger>
												<SelectValue placeholder="Exponential" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="exponential">Exponential</SelectItem>
												<SelectItem value="linear">Linear</SelectItem>
												<SelectItem value="fixed">Fixed</SelectItem>
											</SelectContent>
										</Select>
									</div>
								</div>
								<div className="space-y-2">
									<Label htmlFor="initialDelay">Initial Delay (ms)</Label>
									<Input id="initialDelay" type="number" defaultValue="1000" />
								</div>
							</TabsContent>
							<TabsContent value="transform" className="space-y-4 mt-4">
								<div className="space-y-2">
									<Label htmlFor="transform">Payload Transformation (JSONPath)</Label>
									<Textarea 
										id="transform" 
										placeholder="payload.data"
										className="font-mono text-sm"
										rows={6}
									/>
									<p className="text-xs text-muted-foreground">
										Use JSONPath to transform the payload before sending
									</p>
								</div>
							</TabsContent>
						</Tabs>
						<DialogFooter>
							<Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
							<Button onClick={() => setOpen(false)} className="gap-2">
								<Save className="h-4 w-4" />
								Create Webhook
							</Button>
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
					title="Total Webhooks"
					value={totalWebhooks}
					description="Configured endpoints"
					sparklineData={sparklines.webhooks}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Enabled"
					value={enabledWebhooks}
					change={{ value: 0, type: 'neutral' }}
					description="Active webhooks"
					sparklineData={sparklines.success}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Success Rate"
					value={`${successRate}%`}
					change={{ value: 0.5, type: 'increase' }}
					description="Last 24h"
					sparklineData={sparklines.success}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Avg Latency"
					value="142ms"
					change={{ value: -8, type: 'increase' }}
					description="Delivery time"
					sparklineData={sparklines.success}
					sparklineColor="#8B5CF6"
				/>
			</motion.div>

			{/* Webhooks List */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
				className="grid gap-6 md:grid-cols-2"
			>
				{webhooks.map((webhook, index) => (
					<motion.div
						key={webhook.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
					>
						<Card className="glass-card h-full border-border/50 hover:border-primary/50 transition-all">
							<CardHeader>
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-3">
										<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
											<Webhook className="h-5 w-5 text-primary" />
										</div>
										<div>
											<CardTitle className="text-lg">{webhook.name}</CardTitle>
											<CardDescription className="text-xs font-mono">{webhook.url}</CardDescription>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<Badge className={webhook.enabled ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'}>
											{webhook.enabled ? 'Enabled' : 'Disabled'}
										</Badge>
										<Button variant="ghost" size="icon" onClick={() => setSelectedWebhook(webhook)}>
											<Settings className="h-4 w-4" />
										</Button>
									</div>
								</div>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="grid grid-cols-2 gap-4 text-sm">
									<div>
										<p className="text-muted-foreground">Method</p>
										<p className="font-medium">{webhook.method}</p>
									</div>
									<div>
										<p className="text-muted-foreground">Retry Policy</p>
										<p className="font-medium">{webhook.retryPolicy.maxAttempts} attempts</p>
									</div>
								</div>
								<div className="flex gap-2">
									<Button 
										variant="outline" 
										size="sm" 
										className="flex-1 gap-2"
										onClick={() => handleTest(webhook)}
									>
										<TestTube className="h-4 w-4" />
										Test
									</Button>
									<Button variant="outline" size="sm" className="flex-1 gap-2">
										<Code className="h-4 w-4" />
										View Code
									</Button>
								</div>
							</CardContent>
						</Card>
					</motion.div>
				))}
			</motion.div>

			{/* Test Result Dialog */}
			<Dialog open={testOpen} onOpenChange={setTestOpen}>
				<DialogContent className="glass-card max-w-2xl">
					<DialogHeader>
						<DialogTitle>Webhook Test Result</DialogTitle>
						<DialogDescription>
							Test delivery result for {selectedWebhook?.name || 'webhook'}
						</DialogDescription>
					</DialogHeader>
					{testResult ? (
						<div className="space-y-4">
							<div className="grid grid-cols-3 gap-4">
								<div>
									<p className="text-sm text-muted-foreground">Status</p>
									<Badge className={testResult.status === 200 ? 'bg-green-500/20 text-green-500' : ''}>
										{testResult.status} {testResult.statusText}
									</Badge>
								</div>
								<div>
									<p className="text-sm text-muted-foreground">Latency</p>
									<p className="font-medium">{testResult.latency}ms</p>
								</div>
								<div>
									<p className="text-sm text-muted-foreground">Timestamp</p>
									<p className="font-medium text-xs">{new Date().toLocaleTimeString()}</p>
								</div>
							</div>
							<div>
								<p className="text-sm text-muted-foreground mb-2">Response Body</p>
								<CodeEditorViewer 
									data={testResult.body} 
									readOnly 
									height="200px"
								/>
							</div>
						</div>
					) : (
						<div className="flex items-center justify-center py-8">
							<div className="text-muted-foreground">Testing webhook...</div>
						</div>
					)}
					<DialogFooter>
						<Button onClick={() => setTestOpen(false)}>Close</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

