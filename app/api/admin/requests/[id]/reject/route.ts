import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { updateFarmerRequestStatus, getFarmerRequests } from '@/lib/database';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id: requestId } = await params;

    // Get the farmer request to verify it exists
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

    // Update request status to rejected
    const requestUpdated = await updateFarmerRequestStatus(requestId, 'rejected');
    
    if (!requestUpdated) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update request status' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Farmer request rejected successfully' 
    });
  } catch (error) {
    console.error('Error rejecting farmer request:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 