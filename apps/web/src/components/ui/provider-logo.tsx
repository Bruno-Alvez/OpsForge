'use client';

import * as React from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ProviderLogoProps {
	provider: string;
	className?: string;
	size?: number;
}

// URLs para logos oficiais - apenas ícones, sem texto
// Cores oficiais de cada provider para aplicar via filtros CSS
const providerLogos: Record<string, { src: string; alt: string; colorFilter: string }> = {
	AWS: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/amazonaws.svg',
		alt: 'Amazon Web Services',
		// Laranja AWS #FF9900
		colorFilter: 'brightness(0) saturate(100%) invert(67%) sepia(98%) saturate(1352%) hue-rotate(1deg) brightness(103%) contrast(101%)'
	},
	Azure: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/microsoftazure.svg',
		alt: 'Microsoft Azure',
		// Azul Azure #0078D4
		colorFilter: 'brightness(0) saturate(100%) invert(27%) sepia(98%) saturate(1352%) hue-rotate(195deg) brightness(103%) contrast(101%)'
	},
	GCP: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/googlecloud.svg',
		alt: 'Google Cloud Platform',
		// Azul GCP #4285F4 - mantém cores originais do SVG
		colorFilter: 'none'
	},
	Supabase: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/supabase.svg',
		alt: 'Supabase',
		// Verde Supabase #3ECF8E
		colorFilter: 'brightness(0) saturate(100%) invert(73%) sepia(98%) saturate(1352%) hue-rotate(120deg) brightness(103%) contrast(101%)'
	},
	Cloudflare: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/cloudflare.svg',
		alt: 'Cloudflare',
		// Laranja Cloudflare #F38020
		colorFilter: 'brightness(0) saturate(100%) invert(65%) sepia(98%) saturate(1352%) hue-rotate(5deg) brightness(103%) contrast(101%)'
	},
	Vercel: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/vercel.svg',
		alt: 'Vercel',
		// Branco para fundo escuro
		colorFilter: 'brightness(0) invert(1)'
	},
	Railway: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/railway.svg',
		alt: 'Railway',
		// Branco para fundo escuro
		colorFilter: 'brightness(0) invert(1)'
	},
	DigitalOcean: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/digitalocean.svg',
		alt: 'DigitalOcean',
		// Azul DigitalOcean #0080FF
		colorFilter: 'brightness(0) saturate(100%) invert(40%) sepia(98%) saturate(1352%) hue-rotate(200deg) brightness(103%) contrast(101%)'
	},
	Hostinger: {
		src: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@v9/icons/hostinger.svg',
		alt: 'Hostinger',
		// Laranja Hostinger #FF6C36
		colorFilter: 'brightness(0) saturate(100%) invert(60%) sepia(98%) saturate(1352%) hue-rotate(10deg) brightness(103%) contrast(101%)'
	},
	Custom: {
		src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz4KPC9zdmc+',
		alt: 'Custom Provider',
		colorFilter: 'brightness(0) saturate(100%) invert(50%)'
	}
};

export function ProviderLogo({ provider, className, size = 20 }: ProviderLogoProps) {
	const [hasError, setHasError] = useState(false);
	const logo = providerLogos[provider];

	if (!logo || hasError) {
		return (
			<div
				className={cn('flex items-center justify-center bg-primary/20 rounded text-xs font-medium text-primary', className)}
				style={{ width: size, height: size }}
			>
				{provider.charAt(0)}
			</div>
		);
	}

	return (
		<div
			className={cn('flex items-center justify-center relative flex-shrink-0', className)}
			style={{ width: size, height: size }}
		>
			<img
				src={logo.src}
				alt={logo.alt}
				className="w-full h-full object-contain"
				style={{ 
					width: size, 
					height: size, 
					maxWidth: '100%', 
					maxHeight: '100%',
					// Aplica a cor oficial do provider usando filtros CSS
					filter: logo.colorFilter,
					opacity: 0.95
				}}
				onError={() => setHasError(true)}
			/>
		</div>
	);
}
