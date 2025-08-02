import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { getUserProfile, createUserProfile } from '@/lib/database';
import { currentUser } from '@clerk/nextjs/server';

export async function GET(request: NextRequest) {
  try {
    const userId = await requireAuth();
    const profile = await getUserProfile(userId);
    
    return NextResponse.json({ 
      success: true, 
      profile 
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: 'Authentication required' 
    }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await requireAuth();
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        error: 'User not found' 
      }, { status: 404 });
    }

    // Check if profile already exists
    const existingProfile = await getUserProfile(userId);
    
    if (existingProfile) {
      return NextResponse.json({ 
        success: true, 
        profile: existingProfile 
      });
    }

    // Create new profile
    const email = user.emailAddresses[0]?.emailAddress || '';
    const fullName = user.firstName && user.lastName 
      ? `${user.firstName} ${user.lastName}` 
      : user.firstName || email || 'Unknown User';

    const profile = await createUserProfile(userId, email, fullName);
    
    if (!profile) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to create user profile' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      profile 
    });
  } catch (error) {
    console.error('Error in user profile creation:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 