import { ReactNode, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, AlertCircle } from 'lucide-react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useIsCallerOwner } from '@/hooks/useIsCallerOwner';
import { useActor } from '@/hooks/useActor';
import { useQueryClient } from '@tanstack/react-query';
import { Alert, AlertDescription } from '@/components/ui/alert';
import LoginButton from './LoginButton';

interface AdminGateProps {
  children: ReactNode;
}

export default function AdminGate({ children }: AdminGateProps) {
  const { identity } = useInternetIdentity();
  const { data: isOwner, isLoading: isCheckingOwner, isFetched } = useIsCallerOwner();
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [isClaimingOwnership, setIsClaimingOwnership] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);
  const [claimSuccess, setClaimSuccess] = useState(false);

  const isAuthenticated = !!identity;

  // Show loading state while checking authentication and owner status
  if (isCheckingOwner) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-6">
            <p className="text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Not logged in - show login required message
  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <CardTitle>Admin Access Required</CardTitle>
            <CardDescription>You must be logged in to access the admin panel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Please log in with your Internet Identity to continue.
            </p>
            <div className="flex justify-center">
              <LoginButton />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Logged in but not owner - show access denied
  if (isFetched && !isOwner) {
    const handleClaimOwnership = async () => {
      if (!actor) {
        setClaimError('System not ready. Please try again.');
        return;
      }

      setIsClaimingOwnership(true);
      setClaimError(null);
      setClaimSuccess(false);

      try {
        await actor.claimOwnerAdmin();
        setClaimSuccess(true);
        // Refresh owner status
        await queryClient.invalidateQueries({ queryKey: ['isCallerOwner'] });
      } catch (err: any) {
        if (err.message?.includes('Owner already set')) {
          setClaimError('Access denied. The owner has already been registered by another user.');
        } else {
          setClaimError('Failed to claim ownership. Please try again.');
        }
      } finally {
        setIsClaimingOwnership(false);
      }
    };

    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You do not have permission to access the admin panel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Only the registered owner can access this area.
            </p>
            {claimError && (
              <Alert variant="destructive">
                <AlertDescription>{claimError}</AlertDescription>
              </Alert>
            )}
            {claimSuccess && (
              <Alert>
                <AlertDescription>Successfully claimed ownership! Refreshing...</AlertDescription>
              </Alert>
            )}
            <div className="flex flex-col gap-2">
              <Button 
                onClick={handleClaimOwnership}
                disabled={isClaimingOwnership || claimSuccess}
                variant="outline"
                className="w-full gap-2"
              >
                <Shield className="h-4 w-4" />
                {isClaimingOwnership ? 'Claiming...' : 'Claim Ownership'}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                If no owner has been registered yet, you can claim ownership with this button.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Owner - render admin content
  return (
    <div>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4 text-primary" />
          <span>Owner Access</span>
        </div>
      </div>
      {children}
    </div>
  );
}
