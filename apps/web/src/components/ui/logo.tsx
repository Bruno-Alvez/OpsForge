'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LogoProps {
	className?: string;
	size?: number;
	animated?: boolean;
}

export function Logo({ className, size = 40, animated = true }: LogoProps) {
	const EyeIcon = () => (
		<svg
			width={size}
			height={size}
			viewBox="0 0 40 40"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
		>
			{/* Outer ring - subtle glow */}
			<circle
				cx="20"
				cy="20"
				r="19"
				fill="none"
				stroke="url(#gradient1)"
				strokeWidth="0.5"
				opacity="0.3"
			/>
			
			{/* Eye shape - outer */}
			<ellipse
				cx="20"
				cy="20"
				rx="14"
				ry="9"
				fill="url(#gradient2)"
				opacity="0.1"
			/>
			
			{/* Eye shape - main */}
			<ellipse
				cx="20"
				cy="20"
				rx="12"
				ry="7.5"
				fill="none"
				stroke="url(#gradient3)"
				strokeWidth="1.5"
			/>
			
			{/* Iris */}
			<circle
				cx="20"
				cy="20"
				r="6"
				fill="url(#gradient4)"
			/>
			
			{/* Pupil - animated */}
			{animated ? (
				<motion.circle
					cx="20"
					cy="20"
					r="3"
					fill="url(#gradient5)"
					animate={{
						scale: [1, 1.1, 1],
					}}
					transition={{
						duration: 3,
						repeat: Infinity,
						ease: "easeInOut"
					}}
				/>
			) : (
				<circle
					cx="20"
					cy="20"
					r="3"
					fill="url(#gradient5)"
				/>
			)}
			
			{/* Highlight */}
			<ellipse
				cx="22"
				cy="18"
				rx="1.5"
				ry="2"
				fill="rgba(255, 255, 255, 0.6)"
			/>
			
			{/* Triangle accent (subtle) */}
			<path
				d="M20 8 L24 14 L16 14 Z"
				fill="url(#gradient6)"
				opacity="0.4"
			/>
			
			<defs>
				<linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="hsl(var(--primary))" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
				</linearGradient>
				<linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
				</linearGradient>
				<linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="hsl(var(--primary))" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
				</linearGradient>
				<radialGradient id="gradient4" cx="50%" cy="50%">
					<stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
				</radialGradient>
				<radialGradient id="gradient5" cx="50%" cy="50%">
					<stop offset="0%" stopColor="hsl(var(--primary))" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
				</radialGradient>
				<linearGradient id="gradient6" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="hsl(var(--primary))" />
					<stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
				</linearGradient>
			</defs>
		</svg>
	);

	return <EyeIcon />;
}

