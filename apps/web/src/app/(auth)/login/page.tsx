'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { login } from '@/lib/mock/services/auth';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { Logo } from '@/components/ui/logo';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export default function LoginPage() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError('');

		try {
			await login(email, password);
			router.push('/dashboard');
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Login failed');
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
						<CardTitle className="text-3xl font-bold">Welcome back</CardTitle>
						<CardDescription className="text-base">
							Sign in to your OpsForge account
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
								<Label htmlFor="email" className="text-sm font-medium">Email</Label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="email"
										type="email"
										placeholder="demo@opsforge.io"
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
								transition={{ duration: 0.5, delay: 0.4 }}
								className="space-y-2"
							>
								<Label htmlFor="password" className="text-sm font-medium">Password</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="password"
										type="password"
										placeholder="Enter your password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										className="pl-10 h-11 glass-light border-border/50 focus:border-primary/50"
										required
									/>
								</div>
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
								transition={{ duration: 0.5, delay: 0.5 }}
							>
								<Button 
									type="submit" 
									className="w-full h-11 gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20" 
									disabled={loading}
								>
									{loading ? (
										<>Signing in...</>
									) : (
										<>
											Sign in
											<ArrowRight className="h-4 w-4" />
										</>
									)}
								</Button>
							</motion.div>
						</form>
					</CardContent>
					<CardFooter className="flex flex-col space-y-4">
						<div className="text-center text-sm text-muted-foreground">
							Don't have an account?{' '}
							<Link href="/signup" className="text-primary hover:underline font-medium">
								Sign up for free
							</Link>
						</div>
						<div className="w-full border-t border-border/50 pt-4">
							<div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
								<Sparkles className="h-3 w-3" />
								<span>Demo credentials: demo@opsforge.io / demo</span>
							</div>
						</div>
					</CardFooter>
				</Card>
			</motion.div>
		</div>
	);
}
