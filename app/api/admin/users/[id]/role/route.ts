import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { updateUserRole } from '@/lib/database';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id: userId } = await params;
    const { role } = await request.json();

    if (!role || !['user', 'farmer', 'admin'].includes(role)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid role. Must be user, farmer, or admin' 
      }, { status: 400 });
    }

    const updated = await updateUserRole(userId, role);
    
    if (!updated) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update user role' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'User role updated successfully' 
    });
  } catch (error) {
    console.error('Error updating user role:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 