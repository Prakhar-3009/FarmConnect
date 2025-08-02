import { redirect } from 'next/navigation';
import { requireAuth, getUserRole } from '@/lib/auth';
import Loading from '@/components/loading';

export default async function DashboardPage() {
  try {
    await requireAuth();
    const role = await getUserRole();
    
    // If user doesn't have a role yet (new user), redirect to user dashboard
    // The user profile sync will create the profile automatically
    if (!role) {
      redirect('/dashboard/user');
    }
    
    // Redirect to role-specific dashboard
    switch (role) {
      case 'admin':
        return redirect('/dashboard/admin');
      case 'farmer':
        return redirect('/dashboard/farmer');
      case 'user':
        return redirect('/dashboard/user');
      default:
        return redirect('/dashboard/user');
    }
  } catch (error) {
    redirect('/sign-in');
  }
}
