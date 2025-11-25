'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
	Shield, 
	Activity, 
	Globe, 
	BarChart3, 
	Bell, 
	Webhook, 
	CheckCircle2,
	ArrowRight,
	Sparkles,
	TrendingUp,
	Clock,
	Server
} from 'lucide-react';
import { Logo } from '@/components/ui/logo';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

const features = [
	{
		icon: Webhook,
		title: 'Webhook Management',
		description: 'Complete webhook lifecycle management with retry policies, transformations, and real-time monitoring'
	},
	{
		icon: Activity,
		title: 'Real-time Monitoring',
		description: 'Monitor your infrastructure across AWS, Azure, GCP, and more with instant alerts'
	},
	{
		icon: BarChart3,
		title: 'Advanced Analytics',
		description: 'Deep insights with latency distributions, failure heatmaps, and root cause analysis'
	},
	{
		icon: Bell,
		title: 'Smart Alerting',
		description: 'Intelligent alerts with anomaly detection, multi-channel notifications, and escalation'
	},
	{
		icon: Shield,
		title: 'Enterprise Security',
		description: 'End-to-end encryption, RBAC, audit logs, and compliance-ready architecture'
	},
	{
		icon: Globe,
		title: 'Multi-Cloud Support',
		description: 'Monitor infrastructure across all major cloud providers from a single dashboard'
	}
];

const plans = [
	{
		name: 'Starter',
		price: '$29',
		period: '/month',
		description: 'Perfect for small teams getting started',
		features: [
			'Up to 10 projects',
			'100k webhook deliveries/month',
			'5 infrastructure services',
			'Basic analytics',
			'Email support',
			'7-day retention'
		],
		popular: false,
		cta: 'Start Free Trial'
	},
	{
		name: 'Professional',
		price: '$99',
		period: '/month',
		description: 'For growing teams and businesses',
		features: [
			'Unlimited projects',
			'1M webhook deliveries/month',
			'Unlimited infrastructure services',
			'Advanced analytics & insights',
			'Priority support',
			'30-day retention',
			'Custom integrations',
			'Team collaboration'
		],
		popular: true,
		cta: 'Start Free Trial'
	},
	{
		name: 'Enterprise',
		price: 'Custom',
		period: '',
		description: 'For large organizations with custom needs',
		features: [
			'Everything in Professional',
			'Unlimited everything',
			'Dedicated support',
			'Custom SLAs',
			'On-premise deployment',
			'Advanced security & compliance',
			'Custom integrations',
			'Account manager'
		],
		popular: false,
		cta: 'Contact Sales'
	}
];

const stats = [
	{ value: '99.99%', label: 'Uptime SLA' },
	{ value: '< 50ms', label: 'Avg Latency' },
	{ value: '10M+', label: 'Events Processed' },
	{ value: '500+', label: 'Happy Customers' }
];

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border/50">
				<div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
				<div className="container relative mx-auto px-6 py-24 md:py-32">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
						className="mx-auto max-w-4xl text-center"
					>
						<Badge className="mb-6 glass border-primary/50">
							<Sparkles className="mr-2 h-3 w-3" />
							Enterprise-Grade Observability Platform
						</Badge>
						<h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
							Monitor, Debug, and
							<br />
							<span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
								Optimize Your Infrastructure
							</span>
						</h1>
						<p className="mb-8 text-xl text-muted-foreground md:text-2xl">
							Complete observability for webhooks, APIs, and distributed infrastructure.
							<br />
							Real-time monitoring, intelligent alerts, and deep insights.
						</p>
						<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
							<Button asChild size="lg" className="gap-2 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
								<Link href="/signup">
									Start Free Trial
									<ArrowRight className="h-4 w-4" />
								</Link>
							</Button>
							<Button asChild size="lg" variant="outline" className="gap-2">
								<Link href="/login">
									Sign In
								</Link>
							</Button>
						</div>
					</motion.div>

					{/* Stats */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2, ease: CINEMATIC_EASE }}
						className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4"
					>
						{stats.map((stat, index) => (
							<motion.div
								key={stat.label}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
								className="text-center"
							>
								<div className="text-3xl font-bold md:text-4xl">{stat.value}</div>
								<div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* Features Section */}
			<section className="container mx-auto px-6 py-24">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
					className="mx-auto max-w-2xl text-center mb-16"
				>
					<h2 className="mb-4 text-4xl font-bold tracking-tight">
						Everything you need for
						<br />
						<span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
							Complete Observability
						</span>
					</h2>
					<p className="text-lg text-muted-foreground">
						Built for modern DevOps teams who need visibility, reliability, and peace of mind
					</p>
				</motion.div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{features.map((feature, index) => (
						<motion.div
							key={feature.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: index * 0.1, ease: CINEMATIC_EASE }}
						>
							<Card className="glass-card h-full border-border/50 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
								<CardHeader>
									<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
										<feature.icon className="h-6 w-6 text-primary" />
									</div>
									<CardTitle>{feature.title}</CardTitle>
									<CardDescription>{feature.description}</CardDescription>
								</CardHeader>
							</Card>
						</motion.div>
					))}
				</div>
			</section>

			{/* Pricing Section */}
			<section className="border-t border-border/50 bg-muted/30 py-24">
				<div className="container mx-auto px-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
						className="mx-auto max-w-2xl text-center mb-16"
					>
						<h2 className="mb-4 text-4xl font-bold tracking-tight">
							Simple, Transparent
							<br />
							<span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
								Pricing
							</span>
						</h2>
						<p className="text-lg text-muted-foreground">
							Choose the plan that fits your needs. All plans include a 14-day free trial.
						</p>
					</motion.div>

					<div className="grid gap-8 md:grid-cols-3">
						{plans.map((plan, index) => (
							<motion.div
								key={plan.name}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: index * 0.1, ease: CINEMATIC_EASE }}
							>
							<Card className={`glass-card h-full relative transition-all hover:shadow-xl hover:shadow-primary/10 ${
								plan.popular 
									? 'border-primary/50 shadow-lg shadow-primary/20 scale-105' 
									: 'border-border/50'
							}`}>
								{plan.popular && (
									<div className="absolute -top-4 left-1/2 -translate-x-1/2">
										<Badge className="bg-gradient-to-r from-primary to-primary/80">
											Most Popular
										</Badge>
									</div>
								)}
								<CardHeader>
									<CardTitle className="text-2xl">{plan.name}</CardTitle>
									<CardDescription>{plan.description}</CardDescription>
									<div className="mt-4">
										<span className="text-4xl font-bold">{plan.price}</span>
										{plan.period && <span className="text-muted-foreground">{plan.period}</span>}
									</div>
								</CardHeader>
								<CardContent className="space-y-4">
									<ul className="space-y-3">
										{plan.features.map((feature) => (
											<li key={feature} className="flex items-start gap-2">
												<CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
												<span className="text-sm">{feature}</span>
											</li>
										))}
									</ul>
									<Button 
										asChild 
										className={`w-full mt-6 ${
											plan.popular 
												? 'bg-gradient-to-r from-primary to-primary/80' 
												: ''
										}`}
										variant={plan.popular ? 'default' : 'outline'}
									>
										<Link href={plan.name === 'Enterprise' ? '/contact' : '/signup'}>
											{plan.cta}
										</Link>
									</Button>
								</CardContent>
							</Card>
						</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="container mx-auto px-6 py-24">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
					className="mx-auto max-w-3xl"
				>
					<Card className="glass-card border-primary/50 bg-gradient-to-br from-primary/10 to-background">
						<CardContent className="p-12 text-center">
							<h2 className="mb-4 text-4xl font-bold tracking-tight">
								Ready to get started?
							</h2>
							<p className="mb-8 text-lg text-muted-foreground">
								Join hundreds of teams already using OpsForge to monitor their infrastructure
							</p>
							<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
								<Button asChild size="lg" className="gap-2 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
									<Link href="/signup">
										Start Free Trial
										<ArrowRight className="h-4 w-4" />
									</Link>
								</Button>
								<Button asChild size="lg" variant="outline">
									<Link href="/login">
										View Dashboard
									</Link>
								</Button>
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</section>
		</div>
	);
}
