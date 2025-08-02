'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/client';

export default function TestUploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');

  const testAuth = async () => {
    try {
      const supabase = createClient();
      const { data: { user }, error } = await supabase.auth.getUser();
      
      let authResult = `Auth test: ${user ? 'User authenticated' : 'No user'} - Error: ${error?.message || 'None'}`;
      
      // Test if we can access storage
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
      authResult += `\nStorage buckets: ${buckets ? buckets.length : 0} - Error: ${bucketError?.message || 'None'}`;
      
      setResult(authResult);
    } catch (error) {
      setResult(`Auth test error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testUpload = async () => {
    setIsLoading(true);
    try {
      // Create a simple test image
      const canvas = document.createElement('canvas');
      canvas.width = 100;
      canvas.height = 100;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'red';
        ctx.fillRect(0, 0, 100, 100);
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.fillText('TEST', 20, 50);
      }
      
      canvas.toBlob(async (blob) => {
        if (blob) {
          // Convert blob to base64
          const reader = new FileReader();
          reader.onload = async () => {
            const base64Data = reader.result as string;
            
            try {
              const response = await fetch('/api/upload-image', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ image: base64Data }),
              });

              if (!response.ok) {
                const errorData = await response.json();
                setResult(`Upload failed: ${errorData.error}`);
              } else {
                const data = await response.json();
                setResult(`Upload successful! URL: ${data.imageUrl}`);
              }
            } catch (error) {
              setResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
            setIsLoading(false);
          };
          reader.readAsDataURL(blob);
        } else {
          setResult('Failed to create test image');
          setIsLoading(false);
        }
      }, 'image/png');
    } catch (error) {
      setResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Image Upload Test (API Route)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={testAuth} variant="outline">
            Test Authentication & Storage Access
          </Button>
          
          <Button onClick={testUpload} disabled={isLoading}>
            {isLoading ? 'Testing...' : 'Test Image Upload (API Route)'}
          </Button>
          
          {result && (
            <div className="mt-4 p-4 bg-gray-100 rounded">
              <h3 className="font-medium mb-2">Result:</h3>
              <pre className="text-sm whitespace-pre-wrap">{result}</pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 