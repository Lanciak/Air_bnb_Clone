import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface LoginFormProps {
  onSuccess: () => void;
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await signIn(fullName, password);

      if (error) {
        toast({
          title: "Login failed",
          description: error.message || "Invalid username or password",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Welcome back!",
        description: `Successfully logged in as ${fullName}`,
      });

      onSuccess();
    } catch (error) {
      console.error('Login error:', error);
      toast({
        title: "An error occurred",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4">
          <img 
            src="/uploads/airbnb-logo.png" 
            alt="Airbnb" 
            className="h-8"
          />
        </div>
        <CardTitle className="text-2xl">Welcome to Airbnb</CardTitle>
        <CardDescription>Sign in to continue</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe or Jane Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="airbnb-input"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="airbnb-input"
            />
          </div>
          
          <Button type="submit" className="w-full airbnb-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Continue'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h3 className="font-semibold text-sm mb-2">Test Accounts:</h3>
          <div className="text-sm space-y-1">
            <div><strong>Guest:</strong> John Doe / password123</div>
            <div><strong>Host:</strong> Jane Doe / password321</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LoginForm;
