import { Card, CardContent, CardHeader, CardTitle } from '@opsforge/ui';

export default function Home() {
	return (
		<main className="min-h-screen p-8">
			<div className="max-w-7xl mx-auto">
				<div className="mb-8">
					<h1 className="text-4xl font-bold mb-2">OpsForge Dashboard</h1>
					<p className="text-muted-foreground">
						Webhook delivery and monitoring platform
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<Card>
						<CardHeader>
							<CardTitle>Projects</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-sm text-muted-foreground">
								Manage your webhook projects and endpoints
							</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Events</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-sm text-muted-foreground">
								View and track webhook event deliveries
							</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Monitors</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-sm text-muted-foreground">
								Monitor endpoint health and uptime
							</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</main>
	);
}

