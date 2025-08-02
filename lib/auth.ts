import { auth, currentUser } from '@clerk/nextjs/server';
import { getUserProfile, updateUserRole, createUserProfile } from './database';
import { UserRole } from './types';

export async function getCurrentUser() {
  const user = await currentUser();
  if (!user) return null;

  const profile = await getUserProfile(user.id);
  return { ...user, profile };
}

export async function getCurrentUserProfile() {
  const user = await currentUser();
  if (!user) return null;

  return await getUserProfile(user.id);
}

export async function requireAuth() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Authentication required');
  }
  return userId;
}

export async function requireRole(requiredRole: UserRole) {
  const userId = await requireAuth();
  const profile = await getUserProfile(userId);
  
  if (!profile) {
    throw new Error('User profile not found');
  }

  // Admin can access everything
  if (profile.role === 'admin') {
    return { userId, profile };
  }

  // Check if user has the required role
  if (profile.role !== requiredRole) {
    throw new Error(`Access denied. Required role: ${requiredRole}`);
  }

  return { userId, profile };
}

export async function requireAdmin() {
  return await requireRole('admin');
}

export async function requireFarmer() {
  return await requireRole('farmer');
}

export async function getUserRole(): Promise<UserRole | null> {
  const profile = await getCurrentUserProfile();
  return profile?.role || null;
}

export async function isAdmin(): Promise<boolean> {
  const role = await getUserRole();
  return role === 'admin';
}

export async function isFarmer(): Promise<boolean> {
  const role = await getUserRole();
  return role === 'farmer' || role === 'admin';
}

export async function promoteToFarmer(userId: string): Promise<boolean> {
  return await updateUserRole(userId, 'farmer');
}

export async function promoteToAdmin(userId: string): Promise<boolean> {
  return await updateUserRole(userId, 'admin');
}

export async function demoteToUser(userId: string): Promise<boolean> {
  return await updateUserRole(userId, 'user');
} 