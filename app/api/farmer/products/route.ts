import { NextRequest, NextResponse } from 'next/server';
import { requireFarmer } from '@/lib/auth';
import { createProduct } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const result = await requireFarmer();
    const userId = result.userId;
    const body = await request.json();

    console.log('Product creation request received:', {
      userId,
      hasImage: !!body.image,
      imageLength: body.image ? body.image.length : 0
    });

    let imageUrl = null;
    
    // Handle image upload if provided
    if (body.image) {
      try {
        console.log('Starting image upload process...');
        
        // Upload image using the dedicated upload API
        const uploadResponse = await fetch(`${request.nextUrl.origin}/api/upload-image`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ image: body.image }),
        });

        if (!uploadResponse.ok) {
          const errorData = await uploadResponse.json();
          throw new Error(errorData.error || 'Upload failed');
        }

        const uploadData = await uploadResponse.json();
        imageUrl = uploadData.imageUrl;
        
        console.log('Image uploaded successfully:', imageUrl);
      } catch (error) {
        console.error('Error uploading image:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ 
          success: false, 
          error: `Failed to upload image: ${errorMessage}` 
        }, { status: 500 });
      }
    }

    const productData = {
      farmer_id: userId,
      name: body.name,
      description: body.description,
      price: body.price,
      category: body.category,
      stock_quantity: body.stock_quantity,
      image_url: imageUrl,
      is_active: true
    };

    console.log('Creating product with data:', productData);

    const success = await createProduct(productData);

    if (!success) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to create product. Please check your input and try again.' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Product created successfully' 
    });
  } catch (error) {
    console.error('Error creating product:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ 
      success: false, 
      error: `Internal server error: ${errorMessage}` 
    }, { status: 500 });
  }
} 