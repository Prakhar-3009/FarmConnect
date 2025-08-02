'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';

export default function UserProfileSync() {
  const { user, isLoaded } = useUser();
  const [hasSynced, setHasSynced] = useState(false);

  useEffect(() => {
    if (!isLoaded || !user || hasSynced) return;

    console.log('UserProfileSync: User loaded', user.id);
    
    const syncProfile = async () => {
      try {
        console.log('UserProfileSync: Calling API');
        const response = await fetch('/api/user-profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log('UserProfileSync: API response status', response.status);
        
        if (!response.ok) {
          console.error('Failed to sync user profile');
        } else {
          const result = await response.json();
          console.log('UserProfileSync: Profile synced', result);
          setHasSynced(true);
        }
      } catch (error) {
        console.error('Error syncing user profile:', error);
        setHasSynced(true); // Prevent infinite retries
      }
    };

    syncProfile();
  }, [user, isLoaded, hasSynced]);

  // Always return null to maintain consistent render
  return null;
} 