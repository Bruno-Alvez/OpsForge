'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { signup } from '@/lib/mock/services/auth';
import { Mail, Lock, User, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/ui/logo';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

const benefits = [
	'14-day free trial',
	'No credit card required',
	'Cancel anytime',
	'Full feature access'
];

export default function SignupPage() {
	const router = useRouter();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError('');

		try {
			await signup(email, password, name);
			router.push('/dashboard');
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Signup failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-background p-4">
			<div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
				className="relative w-full max-w-md"
			>
				<Card className="glass-card border-border/50 shadow-xl">
					<CardHeader className="space-y-1 text-center">
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
							className="flex items-center justify-center mb-4"
						>
							<div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg shadow-primary/20 border border-primary/30">
								<Logo size={40} animated={true} />
							</div>
						</motion.div>
						<CardTitle className="text-3xl font-bold">Create your account</CardTitle>
						<CardDescription className="text-base">
							Start your 14-day free trial. No credit card required.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-5">
							<motion.div
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5, delay: 0.3 }}
								className="space-y-2"
							>
								<Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
								<div className="relative">
									<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="name"
										type="text"
										placeholder="John Doe"
										value={name}
										onChange={(e) => setName(e.target.value)}
										className="pl-10 h-11 glass-light border-border/50 focus:border-primary/50"
										required
									/>
								</div>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5, delay: 0.4 }}
								className="space-y-2"
							>
								<Label htmlFor="email" className="text-sm font-medium">Email</Label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="email"
										type="email"
										placeholder="you@example.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className="pl-10 h-11 glass-light border-border/50 focus:border-primary/50"
										required
									/>
								</div>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5, delay: 0.5 }}
								className="space-y-2"
							>
								<Label htmlFor="password" className="text-sm font-medium">Password</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="password"
										type="password"
										placeholder="Create a strong password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										className="pl-10 h-11 glass-light border-border/50 focus:border-primary/50"
										required
									/>
								</div>
								<p className="text-xs text-muted-foreground">
									Must be at least 8 characters
								</p>
							</motion.div>
							{error && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20"
								>
									{error}
								</motion.p>
							)}
							<motion.div
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.6 }}
							>
								<Button 
									type="submit" 
									className="w-full h-11 gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20" 
									disabled={loading}
								>
									{loading ? (
										<>Creating account...</>
									) : (
										<>
											Start Free Trial
											<ArrowRight className="h-4 w-4" />
										</>
									)}
								</Button>
							</motion.div>
						</form>
						<div className="mt-6 space-y-2">
							{benefits.map((benefit, index) => (
								<motion.div
									key={benefit}
									initial={{ opacity: 0, x: -10 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
									className="flex items-center gap-2 text-sm text-muted-foreground"
								>
									<CheckCircle2 className="h-4 w-4 text-primary" />
									<span>{benefit}</span>
								</motion.div>
							))}
						</div>
					</CardContent>
					<CardFooter className="flex flex-col space-y-4">
						<div className="text-center text-sm text-muted-foreground">
							Already have an account?{' '}
							<Link href="/login" className="text-primary hover:underline font-medium">
								Sign in
							</Link>
						</div>
						<div className="w-full border-t border-border/50 pt-4">
							<p className="text-xs text-center text-muted-foreground">
								By signing up, you agree to our{' '}
								<Link href="/terms" className="text-primary hover:underline">
									Terms of Service
								</Link>
								{' '}and{' '}
								<Link href="/privacy" className="text-primary hover:underline">
									Privacy Policy
								</Link>
							</p>
						</div>
					</CardFooter>
				</Card>
			</motion.div>
		</div>
	);
}
