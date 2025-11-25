'use client';

import { useEffect, useState } from 'react';

interface TimestampProps {
	isoString: string;
	className?: string;
	fallback?: string;
}

export function Timestamp({ isoString, className, fallback = 'Never' }: TimestampProps) {
	const [mounted, setMounted] = useState(false);
	const [formatted, setFormatted] = useState<string>('');

	useEffect(() => {
		setMounted(true);
		if (isoString) {
			try {
				setFormatted(new Date(isoString).toLocaleString());
			} catch (e) {
				setFormatted(fallback);
			}
		}
	}, [isoString, fallback]);

	if (!isoString || !isoString.trim()) {
		return <span className={className} suppressHydrationWarning>{fallback}</span>;
	}

	if (!mounted) {
		return <span className={className} suppressHydrationWarning>--</span>;
	}

	return <span className={className} suppressHydrationWarning>{formatted || fallback}</span>;
}

