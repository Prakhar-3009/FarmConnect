import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Create a service role client for server-side operations
const serviceClient = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image } = body;

    if (!image) {
      return NextResponse.json({ 
        success: false, 
        error: 'No image provided' 
      }, { status: 400 });
    }

    // Convert base64 to file
    const base64Data = image.split(',')[1];
    const buffer = Buffer.from(base64Data, 'base64');
    const file = new File([buffer], 'product-image.jpg', { type: 'image/jpeg' });
    
    console.log('Uploading file:', {
      name: file.name,
      size: file.size,
      type: file.type
    });
    
    // Generate a unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    
    const { data, error } = await serviceClient.storage
      .from('product-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Error uploading image:', error);
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to upload image' 
      }, { status: 500 });
    }

    console.log('Upload successful:', data);

    // Get the public URL
    const { data: urlData } = serviceClient.storage
      .from('product-images')
      .getPublicUrl(fileName);

    console.log('Public URL generated:', urlData.publicUrl);

    return NextResponse.json({ 
      success: true, 
      imageUrl: urlData.publicUrl 
    });
  } catch (error) {
    console.error('Error in upload API:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ 
      success: false, 
      error: `Upload failed: ${errorMessage}` 
    }, { status: 500 });
  }
} 