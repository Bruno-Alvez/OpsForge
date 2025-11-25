'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { fetchEvents } from '@/lib/mock/services/events';
import type { WebhookEvent } from '@/lib/mock/services/events';

export function EventsTab({ projectId }: { projectId: string }) {
	const router = useRouter();
	const [events, setEvents] = useState<WebhookEvent[]>([]);
	const [loading, setLoading] = useState(true);
	const [search, setSearch] = useState('');

	useEffect(() => {
		async function load() {
			const result = await fetchEvents(projectId);
			setEvents(result);
			setLoading(false);
		}
		load();
	}, [projectId]);

	const filteredEvents = events.filter(
		(event) =>
			event.eventType.toLowerCase().includes(search.toLowerCase()) ||
			event.endpointUrl.toLowerCase().includes(search.toLowerCase())
	);

	if (loading) {
		return <div className="text-muted-foreground">Loading events...</div>;
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Events</h2>
				<Input
					placeholder="Search events..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="w-64"
				/>
			</div>

			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Event Type</TableHead>
						<TableHead>Endpoint</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Attempts</TableHead>
						<TableHead>Created</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{filteredEvents.map((event, index) => (
						<motion.tr
							key={event.id}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.03 }}
							className="cursor-pointer hover:bg-muted/50"
							onClick={() => router.push(`/projects/${projectId}/events/${event.id}`)}
						>
							<TableCell className="font-medium">{event.eventType}</TableCell>
							<TableCell className="font-mono text-sm text-muted-foreground truncate max-w-[300px]">
								{event.endpointUrl}
							</TableCell>
							<TableCell>
								<span
									className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
										event.status === 'delivered'
											? 'bg-green-500/20 text-green-500'
											: event.status === 'failed'
											? 'bg-red-500/20 text-red-500'
											: event.status === 'retrying'
											? 'bg-yellow-500/20 text-yellow-500'
											: 'bg-gray-500/20 text-gray-500'
									}`}
								>
									{event.status}
								</span>
							</TableCell>
							<TableCell>{event.attempts}</TableCell>
							<TableCell className="text-muted-foreground">
								{new Date(event.createdAt).toLocaleString()}
							</TableCell>
						</motion.tr>
					))}
				</TableBody>
			</Table>
		</div>
	);
}

