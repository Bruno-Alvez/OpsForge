'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
	src?: string;
	alt?: string;
	name?: string;
	size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
	sm: 'h-8 w-8 text-xs',
	md: 'h-10 w-10 text-sm',
	lg: 'h-12 w-12 text-base',
	xl: 'h-16 w-16 text-lg',
};

export function Avatar({ src, alt, name, size = 'md', className, ...props }: AvatarProps) {
	const [hasError, setHasError] = React.useState(false);
	const initials = name
		?.split(' ')
		.map((n) => n[0])
		.join('')
		.toUpperCase()
		.slice(0, 2) || '?';

	return (
		<div
			className={cn(
				'relative flex items-center justify-center rounded-full bg-primary/20 text-primary font-semibold overflow-hidden flex-shrink-0',
				sizeClasses[size],
				className
			)}
			{...props}
		>
			{src && !hasError ? (
				<img
					src={src}
					alt={alt || name}
					className="w-full h-full object-cover"
					onError={() => setHasError(true)}
				/>
			) : (
				<span>{initials}</span>
			)}
		</div>
	);
}

