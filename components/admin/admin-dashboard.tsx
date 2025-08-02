'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle, 
  XCircle, 
  Users, 
  Package, 
  ShoppingCart, 
  Clock,
  UserCheck,
  UserX,
  Crown,
  User
} from 'lucide-react';
import { FarmerRequest, UserProfile } from '@/lib/types';
import { toast } from 'sonner';

interface AdminDashboardProps {
  pendingRequests: FarmerRequest[];
  recentUsers: UserProfile[];
  stats: {
    totalUsers: number;
    totalFarmers: number;
    totalProducts: number;
    totalOrders: number;
    pendingRequests: number;
  };
}

export default function AdminDashboard({ 
  pendingRequests, 
  recentUsers, 
  stats 
}: AdminDashboardProps) {
  const [requests, setRequests] = useState(pendingRequests);
  const [users, setUsers] = useState(recentUsers);

  const handleRequestAction = async (requestId: string, action: 'approve' | 'reject') => {
    try {
      const response = await fetch('/api/admin/farmer-requests', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requestId,
          action,
        }),
      });

      if (response.ok) {
        setRequests(prev => prev.filter(req => req.id !== requestId));
        toast.success(`Request ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      } else {
        toast.error('Failed to process request');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleUserRoleChange = async (userId: string, newRole: 'user' | 'farmer' | 'admin') => {
    try {
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          role: newRole,
        }),
      });

      if (response.ok) {
        setUsers(prev => prev.map(user => 
          user.id === userId ? { ...user, role: newRole } : user
        ));
        toast.success(`User role updated to ${newRole}`);
      } else {
        toast.error('Failed to update user role');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'farmer':
        return <UserCheck className="h-4 w-4 text-green-500" />;
      default:
        return <User className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRoleBadge = (role: string) => {
    const variants = {
      admin: 'bg-yellow-100 text-yellow-800',
      farmer: 'bg-green-100 text-green-800',
      user: 'bg-gray-100 text-gray-800',
    };
    return variants[role as keyof typeof variants] || variants.user;
  };

  return (
    <Tabs defaultValue="requests" className="space-y-4">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="requests">Farmer Requests</TabsTrigger>
        <TabsTrigger value="users">User Management</TabsTrigger>
        <TabsTrigger value="stats">Platform Stats</TabsTrigger>
      </TabsList>

      <TabsContent value="requests" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Pending Farmer Requests ({requests.length})
            </CardTitle>
            <CardDescription>
              Review and approve/reject farmer registration requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            {requests.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No pending requests
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <div key={request.id} className="border rounded-lg p-4 space-y-3">
                                         <div className="flex items-center justify-between">
                       <div>
                         <h4 className="font-semibold">{request.full_name}</h4>
                         <p className="text-sm text-muted-foreground">Request ID: {request.id}</p>
                       </div>
                      <Badge variant="secondary">{request.farming_type}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Phone:</span> {request.phone_number}
                      </div>
                      <div>
                        <span className="font-medium">Location:</span> {request.location}
                      </div>
                    </div>
                    
                    <div>
                      <span className="font-medium">Reason:</span>
                      <p className="text-sm text-muted-foreground mt-1">{request.reason}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleRequestAction(request.id, 'approve')}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRequestAction(request.id, 'reject')}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="users" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Management
            </CardTitle>
            <CardDescription>
              Manage user roles and permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getRoleIcon(user.role)}
                    <div>
                      <h4 className="font-semibold">{user.full_name}</h4>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Badge className={getRoleBadge(user.role)}>
                      {user.role}
                    </Badge>
                    
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant={user.role === 'user' ? 'default' : 'outline'}
                        onClick={() => handleUserRoleChange(user.id, 'user')}
                        disabled={user.role === 'user'}
                      >
                        User
                      </Button>
                      <Button
                        size="sm"
                        variant={user.role === 'farmer' ? 'default' : 'outline'}
                        onClick={() => handleUserRoleChange(user.id, 'farmer')}
                        disabled={user.role === 'farmer'}
                      >
                        Farmer
                      </Button>
                      <Button
                        size="sm"
                        variant={user.role === 'admin' ? 'default' : 'outline'}
                        onClick={() => handleUserRoleChange(user.id, 'admin')}
                        disabled={user.role === 'admin'}
                      >
                        Admin
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="stats" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Total Users:</span>
                <span className="font-semibold">{stats.totalUsers}</span>
              </div>
              <div className="flex justify-between">
                <span>Active Farmers:</span>
                <span className="font-semibold">{stats.totalFarmers}</span>
              </div>
              <div className="flex justify-between">
                <span>Pending Requests:</span>
                <span className="font-semibold">{stats.pendingRequests}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Platform Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Active Products:</span>
                <span className="font-semibold">{stats.totalProducts}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Orders:</span>
                <span className="font-semibold">{stats.totalOrders}</span>
              </div>
              <div className="flex justify-between">
                <span>Success Rate:</span>
                <span className="font-semibold">
                  {stats.totalUsers > 0 ? Math.round((stats.totalFarmers / stats.totalUsers) * 100) : 0}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  );
} 