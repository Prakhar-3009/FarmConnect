import { redirect } from 'next/navigation';
import { getCurrentUserProfile } from '@/lib/auth';
import { getFarmerRequests } from '@/lib/database';
import FarmerRequestForm from '@/components/farmer-request-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UserCheck, Clock } from 'lucide-react';

export default async function FarmerRequestPage() {
  const profile = await getCurrentUserProfile();
  
  if (!profile) {
    redirect('/sign-in');
  }

  // Check if user already has a pending request
  const existingRequests = await getFarmerRequests('pending');
  const userRequest = existingRequests.find(req => req.user_id === profile.id);

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Become a Farmer</h1>
          <p className="text-muted-foreground">
            Apply to sell your products on FarmConnect
          </p>
        </div>

        {userRequest ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Request Status
              </CardTitle>
              <CardDescription>
                Your farmer application is being reviewed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Pending Review</Badge>
                <span className="text-sm text-muted-foreground">
                  Submitted on {new Date(userRequest.created_at).toLocaleDateString()}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <span className="font-medium">Name:</span> {userRequest.full_name}
                </div>
                <div>
                  <span className="font-medium">Phone:</span> {userRequest.phone_number}
                </div>
                <div>
                  <span className="font-medium">Location:</span> {userRequest.location}
                </div>
                <div>
                  <span className="font-medium">Farming Type:</span> {userRequest.farming_type}
                </div>
                <div>
                  <span className="font-medium">Reason:</span>
                  <p className="text-sm text-muted-foreground mt-1">{userRequest.reason}</p>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>What happens next?</strong>
                </p>
                <ul className="text-sm text-blue-700 mt-2 space-y-1">
                  <li>• Our admin team will review your application</li>
                  <li>• You'll receive an email notification once processed</li>
                  <li>• If approved, you'll be able to list your products</li>
                  <li>• The review process typically takes 1-3 business days</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5" />
                Farmer Application
              </CardTitle>
              <CardDescription>
                Tell us about your farming experience and why you want to join FarmConnect
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FarmerRequestForm />
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Benefits of Becoming a Farmer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold">💰 Earn More</h4>
                <p className="text-sm text-muted-foreground">
                  Sell directly to customers and keep more of your profits
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">🌱 Reach More Customers</h4>
                <p className="text-sm text-muted-foreground">
                  Access a wider market of buyers looking for fresh produce
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">📱 Easy Management</h4>
                <p className="text-sm text-muted-foreground">
                  Manage your inventory and orders through our simple dashboard
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">🚚 Flexible Delivery</h4>
                <p className="text-sm text-muted-foreground">
                  Choose your own delivery options and pricing
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 