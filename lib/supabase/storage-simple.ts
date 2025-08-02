import { createClient } from '@/lib/supabase/client';

export async function uploadProductImageSimple(file: File): Promise<string | null> {
  const supabase = createClient();
  
  try {
    // Generate filename
    const fileExt = file.name.split('.').pop();
    const fileName = `test-${Date.now()}.${fileExt}`;
    
    console.log('Attempting upload:', {
      fileName,
      fileSize: file.size,
      fileType: file.type,
      bucketName: 'product-images'
    });

    // Try upload
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, file);

    if (error) {
      console.error('Supabase upload error:', error);
      return null;
    }

    console.log('Upload successful:', data);

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    console.log('Public URL:', urlData.publicUrl);
    return urlData.publicUrl;
  } catch (error) {
    console.error('Unexpected error:', error);
    return null;
  }
} 