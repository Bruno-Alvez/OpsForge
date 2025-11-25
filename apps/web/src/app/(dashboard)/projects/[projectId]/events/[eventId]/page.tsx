'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCw, Clock, AlertCircle, CheckCircle2, XCircle, Copy, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CodeEditorViewer } from '@/components/json-viewer/code-editor';
import { RequestWaterfall } from '@/components/charts/waterfall';
import { fetchEvent, replayEvent } from '@/lib/mock/services/events';
import { fetchRequestTimeline } from '@/lib/mock/services/latency';
import { fetchEventPipeline } from '@/lib/mock/services/analytics';
import { detectAnomaly } from '@/lib/mock/services/anomalies';
import type { WebhookEvent } from '@/lib/mock/services/events';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export default function EventDetailPage() {
	const params = useParams();
	const router = useRouter();
	const projectId = params.projectId as string;
	const eventId = params.eventId as string;
	const [event, setEvent] = useState<WebhookEvent | null>(null);
	const [loading, setLoading] = useState(true);
	const [replaying, setReplaying] = useState(false);
	const [timeline, setTimeline] = useState<any[]>([]);
	const [pipeline, setPipeline] = useState<any[]>([]);
	const [anomaly, setAnomaly] = useState<any>(null);
	const [activeTab, setActiveTab] = useState('overview');

	useEffect(() => {
		async function load() {
			setLoading(true);
			const [eventData, timelineData, pipelineData, anomalyData] = await Promise.all([
				fetchEvent(projectId, eventId),
				fetchRequestTimeline(eventId),
				fetchEventPipeline(eventId),
				detectAnomaly(eventId)
			]);
			setEvent(eventData);
			setTimeline(timelineData);
			setPipeline(pipelineData);
			setAnomaly(anomalyData);
			setLoading(false);
		}
		load();
	}, [projectId, eventId]);

	const handleReplay = async () => {
		setReplaying(true);
		try {
			await replayEvent(projectId, eventId);
			// Reload event data
			const updated = await fetchEvent(projectId, eventId);
			setEvent(updated);
		} finally {
			setReplaying(false);
		}
	};

	const copyToClipboard = (text: string) => {
		navigator.clipboard.writeText(text);
	};

	if (loading || !event) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-muted-foreground">Loading event details...</div>
			</div>
		);
	}

	const totalDuration = timeline.reduce((sum, stage) => sum + stage.duration, 0);
	const payloadJson = JSON.stringify(event.payload, null, 2);
	const headersJson = JSON.stringify(event.headers || {}, null, 2);

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="icon" onClick={() => router.back()}>
						<ArrowLeft className="h-4 w-4" />
					</Button>
					<div>
						<h1 className="text-4xl font-bold tracking-tight">Event Details</h1>
						<p className="text-muted-foreground text-lg mt-1">{event.eventType}</p>
					</div>
				</div>
				<div className="flex items-center gap-2">
					<Button variant="outline" size="sm" onClick={() => copyToClipboard(payloadJson)}>
						<Copy className="h-4 w-4 mr-2" />
						Copy Payload
					</Button>
					<Button onClick={handleReplay} disabled={replaying} className="gap-2">
						<RotateCw className={`h-4 w-4 ${replaying ? 'animate-spin' : ''}`} />
						{replaying ? 'Replaying...' : 'Replay Event'}
					</Button>
				</div>
			</motion.div>

			{/* Anomaly Alert */}
			{anomaly && (
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					className="p-4 rounded-lg border border-yellow-500/50 bg-yellow-500/10"
				>
					<div className="flex items-start gap-3">
						<AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
						<div className="flex-1">
							<p className="font-semibold text-sm">Anomaly Detected</p>
							<p className="text-sm text-muted-foreground mt-1">{anomaly.description}</p>
							<p className="text-xs text-muted-foreground mt-2">
								Deviation: {anomaly.deviation.toFixed(1)}% | Expected: {anomaly.expected} | Actual: {anomaly.value}
							</p>
						</div>
					</div>
				</motion.div>
			)}

			{/* Quick Stats */}
			<div className="grid gap-4 md:grid-cols-4">
				<Card>
					<CardContent className="p-4">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-muted-foreground">Status</p>
								<Badge
									className={
										event.status === 'delivered'
											? 'bg-green-500/20 text-green-500 border-green-500/50 mt-2'
											: event.status === 'failed'
											? 'bg-red-500/20 text-red-500 border-red-500/50 mt-2'
											: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50 mt-2'
									}
								>
									{event.status === 'delivered' && <CheckCircle2 className="h-3 w-3 mr-1" />}
									{event.status === 'failed' && <XCircle className="h-3 w-3 mr-1" />}
									{event.status}
								</Badge>
							</div>
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardContent className="p-4">
						<p className="text-sm text-muted-foreground">Attempts</p>
						<p className="text-2xl font-bold mt-2">{event.attempts}</p>
					</CardContent>
				</Card>
				<Card>
					<CardContent className="p-4">
						<p className="text-sm text-muted-foreground">Total Duration</p>
						<p className="text-2xl font-bold mt-2">{totalDuration}ms</p>
					</CardContent>
				</Card>
				<Card>
					<CardContent className="p-4">
						<p className="text-sm text-muted-foreground">Created</p>
						<p className="text-sm font-medium mt-2">{new Date(event.createdAt).toLocaleString()}</p>
					</CardContent>
				</Card>
			</div>

			{/* Main Content Tabs */}
			<Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
				<TabsList className="grid w-full grid-cols-5">
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="payload">Payload</TabsTrigger>
					<TabsTrigger value="timeline">Timeline</TabsTrigger>
					<TabsTrigger value="pipeline">Pipeline</TabsTrigger>
					<TabsTrigger value="attempts">Attempts</TabsTrigger>
				</TabsList>

				{/* Overview Tab */}
				<TabsContent value="overview" className="space-y-6">
					<div className="grid gap-6 md:grid-cols-2">
						<Card>
							<CardHeader>
								<CardTitle>Event Information</CardTitle>
								<CardDescription>Core event metadata</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div>
									<p className="text-sm text-muted-foreground mb-1">Event Type</p>
									<p className="font-medium font-mono">{event.eventType}</p>
								</div>
								<div>
									<p className="text-sm text-muted-foreground mb-1">Endpoint</p>
									<p className="font-mono text-sm break-all">{event.endpointUrl}</p>
								</div>
								<div>
									<p className="text-sm text-muted-foreground mb-1">Method</p>
									<Badge variant="outline">{event.method || 'POST'}</Badge>
								</div>
								{event.deliveredAt && (
									<div>
										<p className="text-sm text-muted-foreground mb-1">Delivered At</p>
										<p className="font-medium">{new Date(event.deliveredAt).toLocaleString()}</p>
									</div>
								)}
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Request Timeline</CardTitle>
								<CardDescription>Breakdown of request stages</CardDescription>
							</CardHeader>
							<CardContent>
								<RequestWaterfall data={timeline} totalDuration={totalDuration} />
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				{/* Payload Tab */}
				<TabsContent value="payload" className="space-y-6">
					<div className="grid gap-6 md:grid-cols-2">
						<Card>
							<CardHeader>
								<div className="flex items-center justify-between">
									<div>
										<CardTitle>Payload</CardTitle>
										<CardDescription>Event payload data (JSON)</CardDescription>
									</div>
									<Button variant="ghost" size="sm" onClick={() => copyToClipboard(payloadJson)}>
										<Copy className="h-4 w-4" />
									</Button>
								</div>
							</CardHeader>
							<CardContent>
								<CodeEditorViewer value={payloadJson} height="500px" />
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<div className="flex items-center justify-between">
									<div>
										<CardTitle>Headers</CardTitle>
										<CardDescription>HTTP request headers</CardDescription>
									</div>
									<Button variant="ghost" size="sm" onClick={() => copyToClipboard(headersJson)}>
										<Copy className="h-4 w-4" />
									</Button>
								</div>
							</CardHeader>
							<CardContent>
								<CodeEditorViewer value={headersJson} height="500px" />
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				{/* Timeline Tab */}
				<TabsContent value="timeline" className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle>Request Timeline</CardTitle>
							<CardDescription>Detailed breakdown of each request stage</CardDescription>
						</CardHeader>
						<CardContent>
							<RequestWaterfall data={timeline} totalDuration={totalDuration} />
							<div className="mt-6 grid gap-4 md:grid-cols-2">
								{timeline.map((stage, index) => (
									<motion.div
										key={stage.stage}
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: index * 0.1 }}
										className="p-4 rounded-lg border border-border/50"
									>
										<div className="flex items-center justify-between mb-2">
											<span className="font-medium">{stage.stage}</span>
											<Badge variant="outline" className={stage.status === 'success' ? 'text-green-500' : 'text-red-500'}>
												{stage.status}
											</Badge>
										</div>
										<div className="flex items-center gap-4 text-sm text-muted-foreground">
											<span>Duration: {stage.duration}ms</span>
											<span>Start: {stage.startTime}ms</span>
										</div>
									</motion.div>
								))}
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				{/* Pipeline Tab */}
				<TabsContent value="pipeline" className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle>Event Pipeline</CardTitle>
							<CardDescription>Processing stages from ingest to delivery</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{pipeline.map((stage, index) => (
									<motion.div
										key={stage.stage}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: index * 0.1 }}
										className="flex items-center gap-4 p-4 rounded-lg border border-border/50"
									>
										<div className="flex items-center gap-3 flex-1">
											<div className={`h-10 w-10 rounded-full flex items-center justify-center ${
												stage.status === 'success' ? 'bg-green-500/20 text-green-500' :
												stage.status === 'error' ? 'bg-red-500/20 text-red-500' :
												'bg-yellow-500/20 text-yellow-500'
											}`}>
												{index + 1}
											</div>
											<div className="flex-1">
												<p className="font-medium capitalize">{stage.stage}</p>
												<p className="text-sm text-muted-foreground">
													{new Date(stage.timestamp).toLocaleTimeString()}
												</p>
											</div>
										</div>
										<div className="text-right">
											<p className="font-mono text-sm font-bold">{stage.duration}ms</p>
											<Badge variant="outline" className={
												stage.status === 'success' ? 'text-green-500' :
												stage.status === 'error' ? 'text-red-500' : 'text-yellow-500'
											}>
												{stage.status}
											</Badge>
										</div>
									</motion.div>
								))}
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				{/* Attempts Tab */}
				<TabsContent value="attempts" className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle>Delivery Attempts</CardTitle>
							<CardDescription>Complete history of all delivery attempts</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{event.deliveries.map((delivery, index) => (
									<motion.div
										key={delivery.id}
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: index * 0.05 }}
										className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
									>
										<div className="flex items-start justify-between mb-3">
											<div className="flex items-center gap-3">
												<div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold ${
													delivery.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
													'bg-red-500/20 text-red-500'
												}`}>
													{delivery.attempt}
												</div>
												<div>
													<p className="font-medium">Attempt {delivery.attempt}</p>
													<p className="text-xs text-muted-foreground">
														{new Date(delivery.createdAt).toLocaleString()}
													</p>
												</div>
											</div>
											<Badge className={
												delivery.status === 'delivered'
													? 'bg-green-500/20 text-green-500 border-green-500/50'
													: 'bg-red-500/20 text-red-500 border-red-500/50'
											}>
												{delivery.status === 'delivered' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <XCircle className="h-3 w-3 mr-1" />}
												{delivery.status}
											</Badge>
										</div>
										<div className="grid gap-2 md:grid-cols-3 text-sm">
											<div>
												<p className="text-muted-foreground">Status Code</p>
												<p className="font-mono">{delivery.statusCode || 'N/A'}</p>
											</div>
											<div>
												<p className="text-muted-foreground">Response</p>
												<p className="font-mono text-xs truncate">{delivery.response || 'N/A'}</p>
											</div>
											<div>
												<p className="text-muted-foreground">Retry Delay</p>
												<p className="font-mono">{index > 0 ? `${index * 1000}ms` : 'N/A'}</p>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	);
}
