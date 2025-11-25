export interface User {
	id: string;
	email: string;
	name: string;
	avatar?: string;
	role?: string;
	createdAt?: string;
}

export interface AuthResponse {
	user: User;
	token: string;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
	await new Promise((resolve) => setTimeout(resolve, 800));

	if (email === 'demo@opsforge.io' && password === 'demo') {
		return {
			user: {
				id: '1',
				email: 'demo@opsforge.io',
				name: 'Bruno Silva',
				avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno',
				role: 'Owner',
				createdAt: '2024-01-15T10:00:00Z',
			},
			token: 'mock-token-123',
		};
	}

	throw new Error('Invalid credentials');
}

export async function signup(email: string, password: string, name: string): Promise<AuthResponse> {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	return {
		user: {
			id: Math.random().toString(36).substring(7),
			email,
			name,
			avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
			role: 'Member',
			createdAt: new Date().toISOString(),
		},
		token: 'mock-token-' + Math.random().toString(36).substring(7),
	};
}

export async function getCurrentUser(): Promise<User> {
	await new Promise((resolve) => setTimeout(resolve, 300));

	return {
		id: '1',
		email: 'demo@opsforge.io',
		name: 'Bruno Silva',
		avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno',
		role: 'Owner',
		createdAt: '2024-01-15T10:00:00Z',
	};
}

export async function updateUserProfile(data: { name?: string; avatar?: string }): Promise<User> {
	await new Promise((resolve) => setTimeout(resolve, 500));
	
	const current = await getCurrentUser();
	return {
		...current,
		...data,
	};
}
