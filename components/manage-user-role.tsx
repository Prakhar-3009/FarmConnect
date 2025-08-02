'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ManageUserRoleProps {
  userId: string;
  currentRole: string;
}

export default function ManageUserRole({ userId, currentRole }: ManageUserRoleProps) {
  const [selectedRole, setSelectedRole] = useState(currentRole);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleRoleChange = async (newRole: string) => {
    if (newRole === currentRole) return;
    
    setIsUpdating(true);
    
    try {
      const response = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (response.ok) {
        toast.success(`User role updated to ${newRole}`);
        setSelectedRole(newRole);
        // Refresh the page to show updated data
        window.location.reload();
      } else {
        const error = await response.json();
        toast.error(`Failed to update role: ${error.error}`);
        setSelectedRole(currentRole); // Reset to current role
      }
    } catch (error) {
      console.error('Error updating user role:', error);
      toast.error('Failed to update user role');
      setSelectedRole(currentRole); // Reset to current role
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select 
        value={selectedRole} 
        onChange={(e) => handleRoleChange(e.target.value)}
        disabled={isUpdating}
        className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      >
        <option value="user">User</option>
        <option value="farmer">Farmer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
} 