import { createClient } from '@/lib/supabase/client';

export async function syncClerkWithSupabase(userId: string) {
  try {
    if (!userId) {
      console.error('No user ID provided');
      return false;
    }

    const supabase = createClient();
    
    // Sign in to Supabase with Clerk user ID
    const { data, error } = await supabase.auth.signInWithPassword({
      email: `${userId}@clerk.local`, // Use a dummy email
      password: userId, // Use user ID as password
    });

    if (error) {
      console.log('Supabase sign-in failed, trying to sign up...');
      
      // Try to sign up if sign-in fails
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: `${userId}@clerk.local`,
        password: userId,
      });

      if (signUpError) {
        console.error('Supabase sign-up error:', signUpError);
        return false;
      }

      console.log('Supabase sign-up successful');
      return true;
    }

    console.log('Supabase sign-in successful');
    return true;
  } catch (error) {
    console.error('Error syncing Clerk with Supabase:', error);
    return false;
  }
}

export async function getSupabaseUser() {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error) {
    console.error('Error getting Supabase user:', error);
    return null;
  }
  
  return user;
} 