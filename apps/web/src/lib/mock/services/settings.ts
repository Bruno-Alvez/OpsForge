export interface TenantSettings {
	id: string;
	name: string;
	slug: string;
	apiKeys: Array<{
		id: string;
		name: string;
		key: string;
		createdAt: string;
		lastUsed?: string;
	}>;
}

export interface UserProfile {
	id: string;
	name: string;
	email: string;
	avatar?: string;
	role: string;
	createdAt: string;
	timezone?: string;
	language?: string;
}

export async function fetchSettings(): Promise<TenantSettings> {
	await new Promise((resolve) => setTimeout(resolve, 400));

	return {
		id: '1',
		name: 'Demo Tenant',
		slug: 'demo-tenant',
		apiKeys: [
			{
				id: '1',
				name: 'Production API Key',
				key: 'of_live_51H...',
				createdAt: '2024-01-15T10:00:00Z',
				lastUsed: new Date(Date.now() - 3600000).toISOString(),
			},
			{
				id: '2',
				name: 'Development API Key',
				key: 'of_test_72K...',
				createdAt: '2024-02-20T09:00:00Z',
				lastUsed: new Date(Date.now() - 86400000).toISOString(),
			},
		],
	};
}

export async function fetchUserProfile(): Promise<UserProfile> {
	await new Promise((resolve) => setTimeout(resolve, 300));

	return {
		id: '1',
		name: 'Bruno Silva',
		email: 'demo@opsforge.io',
		avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno',
		role: 'Owner',
		createdAt: '2024-01-15T10:00:00Z',
		timezone: 'America/Sao_Paulo',
		language: 'pt-BR',
	};
}

export async function updateUserProfile(data: Partial<UserProfile>): Promise<UserProfile> {
	await new Promise((resolve) => setTimeout(resolve, 500));
	
	const current = await fetchUserProfile();
	return {
		...current,
		...data,
	};
}

export async function createApiKey(name: string): Promise<{ id: string; key: string }> {
	await new Promise((resolve) => setTimeout(resolve, 800));

	return {
		id: Math.random().toString(36).substring(7),
		key: `of_${Math.random().toString(36).substring(2, 15)}_${Math.random().toString(36).substring(2, 10)}`,
	};
}

export async function deleteApiKey(id: string): Promise<void> {
	await new Promise((resolve) => setTimeout(resolve, 500));
}
