import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { updateFarmerRequestStatus, updateUserRole, getFarmerRequests } from '@/lib/database';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id: requestId } = await params;

    // Get the farmer request to get the user_id
    const requests = await getFarmerRequests();
    const farmerRequest = requests.find(req => req.id === requestId);

    if (!farmerRequest) {
      return NextResponse.json({ 
        success: false, 
        error: 'Farmer request not found' 
      }, { status: 404 });
    }

    if (farmerRequest.status !== 'pending') {
      return NextResponse.json({ 
        success: false, 
        error: 'Request has already been processed' 
      }, { status: 400 });
    }

    // Update request status to approved
    const requestUpdated = await updateFarmerRequestStatus(requestId, 'approved');
    
    if (!requestUpdated) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update request status' 
      }, { status: 500 });
    }

    // Update user role to farmer
    const roleUpdated = await updateUserRole(farmerRequest.user_id, 'farmer');
    
    if (!roleUpdated) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update user role' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Farmer request approved successfully' 
    });
  } catch (error) {
    console.error('Error approving farmer request:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 