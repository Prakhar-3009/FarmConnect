import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { createFarmerRequest, getFarmerRequests } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const userId = await requireAuth();
    
    const { full_name, phone_number, location, farming_type, reason } = await request.json();
    
    if (!full_name || !phone_number || !location || !farming_type || !reason) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user already has a pending request
    const existingRequests = await getFarmerRequests('pending');
    const hasPendingRequest = existingRequests.some(req => req.user_id === userId);
    
    if (hasPendingRequest) {
      return NextResponse.json(
        { error: 'You already have a pending request' },
        { status: 400 }
      );
    }

    const success = await createFarmerRequest({
      user_id: userId,
      full_name,
      phone_number,
      location,
      farming_type,
      reason,
    });

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to submit request' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error submitting farmer request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 