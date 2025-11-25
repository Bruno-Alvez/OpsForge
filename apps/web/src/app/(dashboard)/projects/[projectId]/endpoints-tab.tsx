'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { fetchEndpoints, createEndpoint } from '@/lib/mock/services/endpoints';
import type { Endpoint } from '@/lib/mock/services/endpoints';

export function EndpointsTab({ projectId }: { projectId: string }) {
	const [endpoints, setEndpoints] = useState<Endpoint[]>([]);
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [url, setUrl] = useState('');
	const [method, setMethod] = useState('POST');

	useEffect(() => {
		async function load() {
			const result = await fetchEndpoints(projectId);
			setEndpoints(result);
			setLoading(false);
		}
		load();
	}, [projectId]);

	const handleCreate = async () => {
		const endpoint = await createEndpoint(projectId, url, method);
		setEndpoints([...endpoints, endpoint]);
		setOpen(false);
		setUrl('');
		setMethod('POST');
	};

	if (loading) {
		return <div className="text-muted-foreground">Loading endpoints...</div>;
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Endpoints</h2>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button>
							<Plus className="mr-2 h-4 w-4" />
							Create Endpoint
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Create New Endpoint</DialogTitle>
							<DialogDescription>Add a webhook endpoint to receive events</DialogDescription>
						</DialogHeader>
						<div className="space-y-4 py-4">
							<div className="space-y-2">
								<Label htmlFor="url">URL</Label>
								<Input id="url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/webhook" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="method">Method</Label>
								<Input id="method" value={method} onChange={(e) => setMethod(e.target.value)} />
							</div>
						</div>
						<DialogFooter>
							<Button onClick={handleCreate}>Create</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>URL</TableHead>
						<TableHead>Method</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Success Rate</TableHead>
						<TableHead>Requests</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{endpoints.map((endpoint, index) => (
						<motion.tr
							key={endpoint.id}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.05 }}
						>
							<TableCell className="font-mono text-sm">{endpoint.url}</TableCell>
							<TableCell>{endpoint.method}</TableCell>
							<TableCell>
								<span
									className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
										endpoint.status === 'active'
											? 'bg-green-500/20 text-green-500'
											: endpoint.status === 'error'
											? 'bg-red-500/20 text-red-500'
											: 'bg-yellow-500/20 text-yellow-500'
									}`}
								>
									{endpoint.status}
								</span>
							</TableCell>
							<TableCell>{endpoint.successRate}%</TableCell>
							<TableCell>{endpoint.totalRequests.toLocaleString()}</TableCell>
						</motion.tr>
					))}
				</TableBody>
			</Table>
		</div>
	);
}

