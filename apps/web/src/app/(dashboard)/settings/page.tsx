'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, AlertTriangle, User, Camera, Save, Mail, Globe, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar } from '@/components/ui/avatar';
import { fetchSettings, createApiKey, deleteApiKey, fetchUserProfile, updateUserProfile } from '@/lib/mock/services/settings';
import type { TenantSettings, UserProfile } from '@/lib/mock/services/settings';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export default function SettingsPage() {
	const [settings, setSettings] = useState<TenantSettings | null>(null);
	const [profile, setProfile] = useState<UserProfile | null>(null);
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [keyName, setKeyName] = useState('');
	const [editingProfile, setEditingProfile] = useState(false);
	const [profileData, setProfileData] = useState<Partial<UserProfile>>({});

	useEffect(() => {
		async function load() {
			const [settingsData, profileData] = await Promise.all([
				fetchSettings(),
				fetchUserProfile()
			]);
			setSettings(settingsData);
			setProfile(profileData);
			setProfileData(profileData);
			setLoading(false);
		}
		load();
	}, []);

	const handleCreateKey = async () => {
		if (!settings) return;
		const { key } = await createApiKey(keyName);
		setSettings({
			...settings,
			apiKeys: [...settings.apiKeys, { id: Math.random().toString(), name: keyName, key, createdAt: new Date().toISOString() }],
		});
		setOpen(false);
		setKeyName('');
	};

	const handleDeleteKey = async (id: string) => {
		if (!settings) return;
		await deleteApiKey(id);
		setSettings({
			...settings,
			apiKeys: settings.apiKeys.filter((k) => k.id !== id),
		});
	};

	const handleSaveProfile = async () => {
		if (!profile) return;
		const updated = await updateUserProfile(profileData);
		setProfile(updated);
		setEditingProfile(false);
	};

	if (loading || !settings || !profile) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-muted-foreground">Loading...</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
			>
				<h1 className="text-4xl font-bold tracking-tight">Settings</h1>
				<p className="text-muted-foreground text-lg mt-1">Manage your account and tenant settings</p>
			</motion.div>

			<Tabs defaultValue="profile" className="space-y-6">
				<TabsList>
					<TabsTrigger value="profile">Profile</TabsTrigger>
					<TabsTrigger value="tenant">Tenant</TabsTrigger>
					<TabsTrigger value="api-keys">API Keys</TabsTrigger>
					<TabsTrigger value="danger">Danger Zone</TabsTrigger>
				</TabsList>

				{/* Profile Tab */}
				<TabsContent value="profile" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Profile Information</CardTitle>
								<CardDescription>Update your personal information and profile picture</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6">
								{/* Avatar Section */}
								<div className="flex items-center gap-6">
									<Avatar src={profile.avatar} name={profile.name} size="xl" />
									<div className="flex-1">
										<div className="space-y-2">
											<Label>Profile Picture</Label>
											<div className="flex items-center gap-2">
												<Input
													type="url"
													placeholder="Avatar URL"
													value={profileData.avatar || ''}
													onChange={(e) => setProfileData({ ...profileData, avatar: e.target.value })}
													disabled={!editingProfile}
													className="flex-1"
												/>
												<Button variant="outline" size="icon" disabled={!editingProfile}>
													<Camera className="h-4 w-4" />
												</Button>
											</div>
											<p className="text-xs text-muted-foreground">
												Enter a URL for your profile picture or upload an image
											</p>
										</div>
									</div>
								</div>

								<Separator />

								{/* Name Section */}
								<div className="space-y-2">
									<Label htmlFor="name">Full Name</Label>
									<Input
										id="name"
										value={profileData.name || ''}
										onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
										disabled={!editingProfile}
										placeholder="Your full name"
									/>
								</div>

								{/* Email Section */}
								<div className="space-y-2">
									<Label htmlFor="email">Email Address</Label>
									<div className="relative">
										<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
										<Input
											id="email"
											type="email"
											value={profileData.email || ''}
											onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
											disabled={!editingProfile}
											className="pl-10"
											placeholder="your@email.com"
										/>
									</div>
									<p className="text-xs text-muted-foreground">
										Your email address is used for notifications and account recovery
									</p>
								</div>

								{/* Role Section */}
								<div className="space-y-2">
									<Label>Role</Label>
									<div className="flex items-center gap-2">
										<User className="h-4 w-4 text-muted-foreground" />
										<span className="text-sm font-medium">{profile.role}</span>
									</div>
									<p className="text-xs text-muted-foreground">
										Your role in the organization
									</p>
								</div>

								<Separator />

								{/* Preferences */}
								<div className="grid gap-4 md:grid-cols-2">
									<div className="space-y-2">
										<Label htmlFor="timezone">Timezone</Label>
										<div className="relative">
											<Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
											<Input
												id="timezone"
												value={profileData.timezone || ''}
												onChange={(e) => setProfileData({ ...profileData, timezone: e.target.value })}
												disabled={!editingProfile}
												className="pl-10"
												placeholder="America/Sao_Paulo"
											/>
										</div>
									</div>
									<div className="space-y-2">
										<Label htmlFor="language">Language</Label>
										<div className="relative">
											<Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
											<Input
												id="language"
												value={profileData.language || ''}
												onChange={(e) => setProfileData({ ...profileData, language: e.target.value })}
												disabled={!editingProfile}
												className="pl-10"
												placeholder="pt-BR"
											/>
										</div>
									</div>
								</div>

								{/* Action Buttons */}
								<div className="flex items-center justify-end gap-2 pt-4">
									{editingProfile ? (
										<>
											<Button variant="outline" onClick={() => {
												setEditingProfile(false);
												setProfileData(profile);
											}}>
												Cancel
											</Button>
											<Button onClick={handleSaveProfile} className="gap-2">
												<Save className="h-4 w-4" />
												Save Changes
											</Button>
										</>
									) : (
										<Button onClick={() => setEditingProfile(true)} className="gap-2">
											Edit Profile
										</Button>
									)}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				{/* Tenant Tab */}
				<TabsContent value="tenant" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Tenant Information</CardTitle>
								<CardDescription>Your organization details</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div>
									<Label>Name</Label>
									<p className="text-sm font-medium mt-1">{settings.name}</p>
								</div>
								<div>
									<Label>Slug</Label>
									<p className="text-sm font-mono mt-1">{settings.slug}</p>
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				{/* API Keys Tab */}
				<TabsContent value="api-keys" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
					>
						<Card>
							<CardHeader>
								<div className="flex items-center justify-between">
									<div>
										<CardTitle>API Keys</CardTitle>
										<CardDescription>Manage your API keys for authentication</CardDescription>
									</div>
									<Dialog open={open} onOpenChange={setOpen}>
										<DialogTrigger asChild>
											<Button>
												<Plus className="mr-2 h-4 w-4" />
												Create API Key
											</Button>
										</DialogTrigger>
										<DialogContent>
											<DialogHeader>
												<DialogTitle>Create New API Key</DialogTitle>
												<DialogDescription>Give your API key a descriptive name</DialogDescription>
											</DialogHeader>
											<div className="space-y-4 py-4">
												<div className="space-y-2">
													<Label htmlFor="name">Key Name</Label>
													<Input id="name" value={keyName} onChange={(e) => setKeyName(e.target.value)} placeholder="Production API Key" />
												</div>
											</div>
											<DialogFooter>
												<Button onClick={handleCreateKey}>Create</Button>
											</DialogFooter>
										</DialogContent>
									</Dialog>
								</div>
							</CardHeader>
							<CardContent>
								<div className="space-y-4">
									{settings.apiKeys.map((key, index) => (
										<motion.div
											key={key.id}
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.3 + index * 0.1 }}
										>
											<div className="flex items-center justify-between p-4 rounded-lg border">
												<div className="space-y-1">
													<p className="font-medium">{key.name}</p>
													<p className="text-sm font-mono text-muted-foreground">{key.key}</p>
													<p className="text-xs text-muted-foreground">
														Created {new Date(key.createdAt).toLocaleDateString()}
														{key.lastUsed && ` • Last used ${new Date(key.lastUsed).toLocaleDateString()}`}
													</p>
												</div>
												<Button variant="ghost" size="icon" onClick={() => handleDeleteKey(key.id)}>
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										</motion.div>
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				{/* Danger Zone Tab */}
				<TabsContent value="danger" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.4, ease: CINEMATIC_EASE }}
					>
						<Card className="border-destructive">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-destructive">
									<AlertTriangle className="h-5 w-5" />
									Danger Zone
								</CardTitle>
								<CardDescription>Irreversible and destructive actions</CardDescription>
							</CardHeader>
							<CardContent>
								<Separator className="my-4" />
								<div className="space-y-4">
									<div className="flex items-center justify-between">
										<div>
											<p className="font-medium">Delete Tenant</p>
											<p className="text-sm text-muted-foreground">Permanently delete your tenant and all associated data</p>
										</div>
										<Button variant="destructive">Delete Tenant</Button>
									</div>
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
