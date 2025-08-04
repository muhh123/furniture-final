'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, type User } from '../utils/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const currentUser = auth.getUser();
      const isAuth = auth.isAuthenticated();
      
      setUser(currentUser);
      setIsAuthenticated(isAuth);
      setIsLoading(false);

      if (!isAuth) {
        // Store the current path to redirect back after login
        const currentPath = window.location.pathname;
        if (currentPath !== '/login' && currentPath !== '/register') {
          localStorage.setItem('redirectAfterLogin', currentPath);
        }
        router.push(redirectTo);
      }
    };

    checkAuth();
  }, [router, redirectTo]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
        <div className="card p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null;
  }

  // Render children with user context
  return <>{children}</>;
}

// Hook to get current user in protected components
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const currentUser = auth.getUser();
    const isAuth = auth.isAuthenticated();
    setUser(currentUser);
    setIsAuthenticated(isAuth);
  }, []);

  return { user, isAuthenticated };
}
