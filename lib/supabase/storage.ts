import { createClient } from '@/lib/supabase/client';
import { syncClerkWithSupabase } from './auth-sync';
import { useUser } from '@clerk/nextjs';

export async function uploadProductImage(file: File): Promise<string | null> {
  const supabase = createClient();
  
  try {
    // Get user ID from Clerk client
    const { user } = useUser();
    if (!user) {
      console.error('No Clerk user found');
      return null;
    }

    // First, sync Clerk authentication with Supabase
    const syncSuccess = await syncClerkWithSupabase(user.id);
    if (!syncSuccess) {
      console.error('Failed to sync authentication with Supabase');
      return null;
    }

    // Check if user is authenticated
    const { data: { user: supabaseUser }, error: authError } = await supabase.auth.getUser();
    if (authError || !supabaseUser) {
      console.error('Authentication error after sync:', authError);
      return null;
    }

    console.log('User authenticated for upload:', supabaseUser.id);

    // Generate a unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    
    console.log('Uploading file:', fileName, 'Size:', file.size, 'Type:', file.type);
    
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Error uploading image:', error);
      return null;
    }

    console.log('Upload successful:', data);

    // Get the public URL
    const { data: urlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    console.log('Public URL generated:', urlData.publicUrl);
    return urlData.publicUrl;
  } catch (error) {
    console.error('Unexpected error during upload:', error);
    return null;
  }
}

export async function deleteProductImage(imageUrl: string): Promise<boolean> {
  const supabase = createClient();
  
  try {
    // Get user ID from Clerk client
    const { user } = useUser();
    if (!user) {
      console.error('No Clerk user found for deletion');
      return false;
    }

    // Sync authentication first
    const syncSuccess = await syncClerkWithSupabase(user.id);
    if (!syncSuccess) {
      console.error('Failed to sync authentication for deletion');
      return false;
    }

    // Extract filename from URL
    const filename = imageUrl.split('/').pop();
    if (!filename) {
      console.error('Could not extract filename from URL:', imageUrl);
      return false;
    }

    const { error } = await supabase.storage
      .from('product-images')
      .remove([filename]);

    if (error) {
      console.error('Error deleting image:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error during deletion:', error);
    return false;
  }
} 