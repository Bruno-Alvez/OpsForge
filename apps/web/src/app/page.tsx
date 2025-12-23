'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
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
	Server,
	Zap,
	Star
} from 'lucide-react';
import { Logo } from '@/components/ui/logo';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

// Animated particles component
function FloatingParticles() {
	const particles = Array.from({ length: 50 });
	
	return (
		<div className="absolute inset-0 overflow-hidden pointer-events-none">
			{particles.map((_, i) => (
				<motion.div
					key={i}
					className="absolute rounded-full"
					style={{
						width: Math.random() * 4 + 2,
						height: Math.random() * 4 + 2,
						left: `${Math.random() * 100}%`,
						top: `${Math.random() * 100}%`,
						background: `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`,
						boxShadow: `0 0 ${Math.random() * 20 + 10}px rgba(59, 130, 246, 0.5)`,
					}}
					animate={{
						y: [0, -30, 0],
						x: [0, Math.random() * 20 - 10, 0],
						opacity: [0.2, 0.8, 0.2],
						scale: [1, 1.5, 1],
					}}
					transition={{
						duration: Math.random() * 3 + 2,
						repeat: Infinity,
						delay: Math.random() * 2,
						ease: "easeInOut",
					}}
				/>
			))}
		</div>
	);
}

// Animated grid background
function AnimatedGrid() {
	return (
		<div className="absolute inset-0 opacity-[0.03]">
			<div className="absolute inset-0" style={{
				backgroundImage: `
					linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
					linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
				`,
				backgroundSize: '50px 50px',
			}} />
			<motion.div
				className="absolute inset-0"
				animate={{
					backgroundPosition: ['0% 0%', '100% 100%'],
				}}
				transition={{
					duration: 20,
					repeat: Infinity,
					repeatType: 'reverse',
				}}
				style={{
					backgroundImage: `
						linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
						linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
					`,
					backgroundSize: '50px 50px',
				}}
			/>
		</div>
	);
}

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
	const heroRef = useRef<HTMLDivElement>(null);
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ['start start', 'end start']
	});
	const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
	const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
	
	const springConfig = { damping: 25, stiffness: 200 };
	const x = useSpring(mouseX, springConfig);
	const y = useSpring(mouseY, springConfig);
	
	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			mouseX.set(e.clientX / window.innerWidth);
			mouseY.set(e.clientY / window.innerHeight);
			setMousePosition({ x: e.clientX, y: e.clientY });
		};
		
		window.addEventListener('mousemove', handleMouseMove);
		return () => window.removeEventListener('mousemove', handleMouseMove);
	}, [mouseX, mouseY]);

	return (
		<div className="min-h-screen bg-background relative overflow-hidden">
			{/* Animated grid background - global */}
			<AnimatedGrid />
			
			{/* Hero Section */}
			<section ref={heroRef} className="relative overflow-hidden border-b border-border/50">
				{/* Enhanced animated gradient background */}
				<div className="absolute inset-0">
					<motion.div
						style={{
							x: useTransform(x, [0, 1], [-50, 50]),
							y: useTransform(y, [0, 1], [-50, 50]),
						}}
						className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-background"
					/>
					<motion.div
						animate={{
							backgroundPosition: ['0% 0%', '100% 100%'],
						}}
						transition={{
							duration: 20,
							repeat: Infinity,
							repeatType: 'reverse',
						}}
						className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/10 bg-[length:200%_200%] opacity-60"
					/>
					<motion.div
						animate={{
							backgroundPosition: ['100% 100%', '0% 0%'],
						}}
						transition={{
							duration: 25,
							repeat: Infinity,
							repeatType: 'reverse',
						}}
						className="absolute inset-0 bg-gradient-to-tl from-purple-500/10 via-transparent to-blue-500/10 bg-[length:200%_200%] opacity-40"
					/>
					{/* Floating particles */}
					<FloatingParticles />
					{/* Radial glow effect following mouse */}
					<motion.div
						className="absolute w-[800px] h-[800px] rounded-full blur-3xl opacity-20"
						style={{
							background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
							x: useTransform(x, [0, 1], [-400, 400]),
							y: useTransform(y, [0, 1], [-400, 400]),
							left: '50%',
							top: '50%',
						}}
					/>
				</div>
				
				<motion.div
					style={{ opacity, scale }}
					className="container relative mx-auto px-6 py-24 md:py-32"
				>
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
						className="mx-auto max-w-4xl text-center"
					>
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.6, delay: 0.2, ease: CINEMATIC_EASE }}
						>
							<Badge className="mb-6 glass border-primary/50 backdrop-blur-xl">
								<Sparkles className="mr-2 h-3 w-3 animate-pulse" />
								Enterprise-Grade Observability Platform
							</Badge>
						</motion.div>
						
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3, ease: CINEMATIC_EASE }}
							className="mb-6 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl relative"
						>
							<motion.span
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8, delay: 0.4 }}
								className="block"
							>
								Monitor, Debug, and
							</motion.span>
							<br />
							<motion.span
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 1, delay: 0.5 }}
								className="relative inline-block"
							>
								<span className="bg-gradient-to-r from-primary via-blue-400 via-purple-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_ease-in-out_infinite] relative z-10">
									Optimize Your Infrastructure
								</span>
								{/* Glow effect behind text */}
								<motion.span
									className="absolute inset-0 bg-gradient-to-r from-primary/40 via-blue-400/40 via-purple-400/40 to-primary/40 blur-2xl -z-10"
									animate={{
										opacity: [0.4, 0.8, 0.4],
									}}
									transition={{
										duration: 3,
										repeat: Infinity,
										ease: "easeInOut",
									}}
								>
									Optimize Your Infrastructure
								</motion.span>
							</motion.span>
						</motion.h1>
						
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.4, ease: CINEMATIC_EASE }}
							className="mb-10 text-xl text-muted-foreground md:text-2xl leading-relaxed"
						>
							Complete observability for webhooks, APIs, and distributed infrastructure.
							<br />
							<span className="text-foreground/80">Real-time monitoring, intelligent alerts, and deep insights.</span>
						</motion.p>
						
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.5, ease: CINEMATIC_EASE }}
							className="flex flex-col items-center justify-center gap-4 sm:flex-row"
						>
							<motion.div
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								<Button 
									asChild 
									size="lg" 
									className="gap-2 bg-gradient-to-r from-primary via-blue-500 to-primary shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:shadow-3xl transition-all duration-500 group relative overflow-hidden"
								>
									<Link href="/signup" className="flex items-center gap-2 relative z-10">
										<motion.span
											className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
											animate={{
												x: ['-100%', '100%'],
											}}
											transition={{
												duration: 2,
												repeat: Infinity,
												repeatDelay: 1,
											}}
										/>
										Start Free Trial
										<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
									</Link>
								</Button>
							</motion.div>
							<motion.div
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								<Button 
									asChild 
									size="lg" 
									variant="outline" 
									className="gap-2 hover:bg-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 backdrop-blur-sm"
								>
									<Link href="/login">
										Sign In
									</Link>
								</Button>
							</motion.div>
						</motion.div>
					</motion.div>

					{/* Stats */}
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.6, ease: CINEMATIC_EASE }}
						className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4"
					>
						{stats.map((stat, index) => (
							<motion.div
								key={stat.label}
								initial={{ opacity: 0, y: 20, scale: 0.9 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								transition={{ 
									duration: 0.5, 
									delay: 0.7 + index * 0.1,
									ease: CINEMATIC_EASE
								}}
								whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
								className="text-center p-6 rounded-xl glass-card border-border/30 hover:border-primary/50 transition-all duration-500 relative overflow-hidden group"
							>
								{/* Hover glow effect */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
									initial={false}
								/>
								<div className="relative z-10">
									<motion.div 
										className="text-3xl font-bold md:text-4xl bg-gradient-to-br from-primary via-blue-400 to-purple-400 bg-clip-text text-transparent"
										animate={{
											backgroundPosition: ['0%', '100%'],
										}}
										transition={{
											duration: 3,
											repeat: Infinity,
											repeatType: 'reverse',
										}}
										style={{
											backgroundSize: '200% auto',
										}}
									>
										{stat.value}
									</motion.div>
									<div className="mt-2 text-sm text-muted-foreground font-medium group-hover:text-foreground/80 transition-colors">
										{stat.label}
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				</motion.div>
			</section>

			{/* Features Section */}
			<section className="container mx-auto px-6 py-24 relative">
				{/* Background glow for features section */}
				<motion.div
					className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-50"
					animate={{
						opacity: [0.3, 0.6, 0.3],
					}}
					transition={{
						duration: 4,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				/>
				
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: '-100px' }}
					transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
					className="mx-auto max-w-2xl text-center mb-20 relative z-10"
				>
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
						className="inline-block mb-4"
					>
						<Badge variant="outline" className="glass border-primary/30 hover:border-primary/50 transition-colors">
							<Zap className="mr-2 h-3 w-3 animate-pulse" />
							Features
						</Badge>
					</motion.div>
					<h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
						Everything you need for
						<br />
						<span className="bg-gradient-to-r from-primary via-blue-400 via-purple-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_ease-in-out_infinite]">
							Complete Observability
						</span>
					</h2>
					<p className="text-lg text-muted-foreground md:text-xl">
						Built for modern DevOps teams who need visibility, reliability, and peace of mind
					</p>
				</motion.div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 relative z-10">
					{features.map((feature, index) => (
						<motion.div
							key={feature.title}
							initial={{ opacity: 0, y: 30, scale: 0.95 }}
							whileInView={{ opacity: 1, y: 0, scale: 1 }}
							viewport={{ once: true, margin: '-50px' }}
							transition={{ 
								duration: 0.6, 
								delay: index * 0.1, 
								ease: CINEMATIC_EASE 
							}}
							whileHover={{ y: -12, scale: 1.03, rotateY: 2 }}
							className="h-full"
						>
							<Card className="glass-card h-full border-border/50 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/30 group cursor-pointer relative overflow-hidden">
								{/* Animated background gradient on hover */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
									initial={false}
								/>
								{/* Shimmer effect */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100"
									animate={{
										x: ['-100%', '100%'],
									}}
									transition={{
										duration: 1.5,
										repeat: Infinity,
										repeatDelay: 2,
									}}
								/>
								<CardHeader className="space-y-4 relative z-10">
									<motion.div
										whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.15 }}
										transition={{ duration: 0.5 }}
										className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/40 group-hover:to-primary/20 transition-all duration-500 relative overflow-hidden"
									>
										{/* Icon glow */}
										<motion.div
											className="absolute inset-0 bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
											initial={false}
										/>
										<feature.icon className="h-7 w-7 text-primary group-hover:scale-110 transition-transform duration-300 relative z-10" />
									</motion.div>
									<CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 bg-gradient-to-r from-foreground to-foreground/80 group-hover:from-primary group-hover:to-blue-400 bg-clip-text text-transparent">
										{feature.title}
									</CardTitle>
									<CardDescription className="text-base leading-relaxed group-hover:text-foreground/90 transition-colors">
										{feature.description}
									</CardDescription>
								</CardHeader>
							</Card>
						</motion.div>
					))}
				</div>
			</section>

			{/* Pricing Section */}
			<section className="border-t border-border/50 bg-muted/30 py-24 relative overflow-hidden">
				{/* Enhanced background decoration */}
				<motion.div 
					className="absolute inset-0 bg-gradient-to-b from-primary/10 via-purple-500/5 to-transparent"
					animate={{
						opacity: [0.5, 0.8, 0.5],
					}}
					transition={{
						duration: 5,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				/>
				<motion.div
					className="absolute inset-0"
					animate={{
						backgroundPosition: ['0% 0%', '100% 100%'],
					}}
					transition={{
						duration: 30,
						repeat: Infinity,
						repeatType: 'reverse',
					}}
					style={{
						backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
						backgroundSize: '200% 200%',
					}}
				/>
				
				<div className="container mx-auto px-6 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: '-100px' }}
						transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
						className="mx-auto max-w-2xl text-center mb-20"
					>
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5 }}
							className="inline-block mb-4"
						>
							<Badge variant="outline" className="glass border-primary/30">
								<Star className="mr-2 h-3 w-3" />
								Pricing
							</Badge>
						</motion.div>
						<h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
							Simple, Transparent
							<br />
							<span className="bg-gradient-to-r from-primary via-blue-400 via-purple-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_ease-in-out_infinite]">
								Pricing
							</span>
						</h2>
						<p className="text-lg text-muted-foreground md:text-xl">
							Choose the plan that fits your needs. All plans include a 14-day free trial.
						</p>
					</motion.div>

					<div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
						{plans.map((plan, index) => (
							<motion.div
								key={plan.name}
								initial={{ opacity: 0, y: 30, scale: 0.95 }}
								whileInView={{ opacity: 1, y: 0, scale: 1 }}
								viewport={{ once: true, margin: '-50px' }}
								transition={{ 
									duration: 0.6, 
									delay: index * 0.15, 
									ease: CINEMATIC_EASE 
								}}
								whileHover={{ y: -10, scale: plan.popular ? 1.05 : 1.02 }}
								className="h-full"
							>
							<Card className={`glass-card h-full relative transition-all duration-500 group overflow-hidden ${
								plan.popular 
									? 'border-primary/60 shadow-2xl shadow-primary/40 bg-gradient-to-br from-primary/15 via-background to-background' 
									: 'border-border/50 hover:border-primary/40'
							} hover:shadow-2xl hover:shadow-primary/30`}>
								{/* Animated background for popular plan */}
								{plan.popular && (
									<motion.div
										className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-blue-500/10"
										animate={{
											opacity: [0.5, 0.8, 0.5],
										}}
										transition={{
											duration: 4,
											repeat: Infinity,
											ease: "easeInOut",
										}}
									/>
								)}
								{/* Shimmer effect */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
									animate={{
										x: ['-100%', '100%'],
									}}
									transition={{
										duration: 2,
										repeat: Infinity,
										repeatDelay: 1,
									}}
								/>
								{plan.popular && (
									<motion.div
										initial={{ opacity: 0, y: -10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.5, delay: 0.3 }}
										className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
									>
										<Badge className="bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/50">
											<Star className="mr-1 h-3 w-3 fill-current" />
											Most Popular
										</Badge>
									</motion.div>
								)}
								<CardHeader className="space-y-4 pb-6 relative z-10">
									<div>
										<CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors duration-300 bg-gradient-to-r from-foreground to-foreground/80 group-hover:from-primary group-hover:to-blue-400 bg-clip-text text-transparent">
											{plan.name}
										</CardTitle>
										<CardDescription className="text-base group-hover:text-foreground/90 transition-colors">
											{plan.description}
										</CardDescription>
									</div>
									<div className="mt-6">
										<span className="text-5xl font-bold bg-gradient-to-br from-primary via-blue-400 to-purple-400 bg-clip-text text-transparent">
											{plan.price}
										</span>
										{plan.period && (
											<span className="text-muted-foreground text-lg ml-2 group-hover:text-foreground/70 transition-colors">
												{plan.period}
											</span>
										)}
									</div>
								</CardHeader>
								<CardContent className="space-y-6 pt-6 relative z-10">
									<ul className="space-y-4">
										{plan.features.map((feature, featureIndex) => (
											<motion.li
												key={feature}
												initial={{ opacity: 0, x: -10 }}
												whileInView={{ opacity: 1, x: 0 }}
												viewport={{ once: true }}
												transition={{ 
													duration: 0.4, 
													delay: 0.4 + (index * 0.15) + (featureIndex * 0.05) 
												}}
												className="flex items-start gap-3 group/item"
											>
												<motion.div
													whileHover={{ scale: 1.2, rotate: 360 }}
													transition={{ duration: 0.5 }}
												>
													<CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
												</motion.div>
												<span className="text-sm leading-relaxed group-hover/item:text-foreground transition-colors">{feature}</span>
											</motion.li>
										))}
									</ul>
									<motion.div
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
										className="relative overflow-hidden rounded-md"
									>
										<Button 
											asChild 
											className={`w-full mt-8 h-12 text-base font-semibold transition-all duration-500 group relative ${
												plan.popular 
													? 'bg-gradient-to-r from-primary via-blue-500 to-primary hover:from-primary/90 hover:via-blue-600 hover:to-primary/90 shadow-2xl shadow-primary/40 hover:shadow-primary/60' 
													: 'hover:bg-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20'
											}`}
											variant={plan.popular ? 'default' : 'outline'}
										>
											<Link href={plan.name === 'Enterprise' ? '/contact' : '/signup'} className="flex items-center justify-center gap-2 relative z-10">
												{plan.popular && (
													<motion.span
														className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
														animate={{
															x: ['-100%', '100%'],
														}}
														transition={{
															duration: 2,
															repeat: Infinity,
															repeatDelay: 1,
														}}
													/>
												)}
												{plan.cta}
												<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
											</Link>
										</Button>
									</motion.div>
								</CardContent>
							</Card>
						</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="container mx-auto px-6 py-24 relative">
				<motion.div
					initial={{ opacity: 0, y: 30, scale: 0.95 }}
					whileInView={{ opacity: 1, y: 0, scale: 1 }}
					viewport={{ once: true, margin: '-100px' }}
					transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
					className="mx-auto max-w-4xl"
				>
					<Card className="glass-card border-primary/60 bg-gradient-to-br from-primary/15 via-purple-500/10 via-blue-500/10 to-background relative overflow-hidden group shadow-2xl shadow-primary/20">
						{/* Enhanced animated background gradient */}
						<motion.div 
							className="absolute inset-0 bg-gradient-to-r from-primary/30 via-blue-500/20 via-purple-500/20 to-primary/30"
							animate={{
								opacity: [0.3, 0.6, 0.3],
								backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
							}}
							transition={{
								duration: 5,
								repeat: Infinity,
								ease: "easeInOut",
							}}
							style={{
								backgroundSize: '200% 200%',
							}}
						/>
						{/* Shimmer effect */}
						<motion.div
							className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
							animate={{
								x: ['-100%', '100%'],
							}}
							transition={{
								duration: 3,
								repeat: Infinity,
								repeatDelay: 2,
							}}
						/>
						
						<CardContent className="p-12 md:p-16 text-center relative z-10">
							<motion.div
								initial={{ opacity: 0, scale: 0.9 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5 }}
								className="inline-block mb-6"
							>
								<Badge variant="outline" className="glass border-primary/50">
									<Sparkles className="mr-2 h-3 w-3 animate-pulse" />
									Get Started Today
								</Badge>
							</motion.div>
							
							<h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_ease-in-out_infinite]">
								Ready to get started?
							</h2>
							<p className="mb-10 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto group-hover:text-foreground/90 transition-colors">
								Join hundreds of teams already using OpsForge to monitor their infrastructure.
								<br />
								<span className="text-foreground/80">Start your free trial today, no credit card required.</span>
							</p>
							<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
								<motion.div
									whileHover={{ scale: 1.08, y: -2 }}
									whileTap={{ scale: 0.95 }}
									className="relative"
								>
									<Button 
										asChild 
										size="lg" 
										className="gap-2 bg-gradient-to-r from-primary via-blue-500 to-primary shadow-2xl shadow-primary/40 hover:shadow-primary/60 text-base font-semibold h-12 px-8 group relative overflow-hidden"
									>
										<Link href="/signup" className="flex items-center gap-2 relative z-10">
											<motion.span
												className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
												animate={{
													x: ['-100%', '100%'],
												}}
												transition={{
													duration: 2,
													repeat: Infinity,
													repeatDelay: 1,
												}}
											/>
											Start Free Trial
											<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
										</Link>
									</Button>
								</motion.div>
								<motion.div
									whileHover={{ scale: 1.08, y: -2 }}
									whileTap={{ scale: 0.95 }}
								>
									<Button 
										asChild 
										size="lg" 
										variant="outline"
										className="text-base font-semibold h-12 px-8 hover:bg-primary/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 backdrop-blur-sm transition-all duration-300"
									>
										<Link href="/login">
											View Dashboard
										</Link>
									</Button>
								</motion.div>
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</section>
		</div>
	);
}
