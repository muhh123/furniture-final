'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  User, 
  ShoppingBag, 
  Heart, 
  Package, 
  CreditCard, 
  Settings, 
  ArrowLeft, 
  ArrowRight,
  TrendingUp,
  Clock,
  Star,
  Plus
} from 'lucide-react';
import ProtectedRoute, { useAuth } from '../../components/ProtectedRoute';
import { auth } from '../../utils/auth';

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: string[];
}

interface DashboardStats {
  totalOrders: number;
  totalSpent: number;
  favoriteItems: number;
  recentOrders: Order[];
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalSpent: 0,
    favoriteItems: 0,
    recentOrders: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading dashboard data
    // TODO: Replace with actual API calls to fetch user stats
    const loadDashboardData = async () => {
      setIsLoading(true);
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data - replace with actual API calls
        setStats({
          totalOrders: 12,
          totalSpent: 2450.00,
          favoriteItems: 8,
          recentOrders: [
            {
              id: '1',
              date: '2024-01-15',
              total: 299.99,
              status: 'Delivered',
              items: ['Modern Sofa', 'Coffee Table']
            },
            {
              id: '2',
              date: '2024-01-10',
              total: 149.99,
              status: 'Shipped',
              items: ['Dining Chair Set']
            },
            {
              id: '3',
              date: '2024-01-05',
              total: 89.99,
              status: 'Processing',
              items: ['Table Lamp']
            }
          ]
        });
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-2xl font-bold text-primary-600">
                FurniStore
              </Link>
              <div className="flex items-center text-gray-500">
                <ArrowLeft className="h-4 w-4 mr-1" />
                <Link href="/" className="hover:text-primary-600 transition-colors">
                  Back to Home
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-gray-600" />
              <span className="text-gray-700">
                {user.firstName} {user.lastName}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your FurniStore account
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                  </div>
                  <div className="p-3 bg-primary-100 rounded-full">
                    <ShoppingBag className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
              </div>

              <div className="card p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold text-gray-900">${stats.totalSpent.toFixed(2)}</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <CreditCard className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="card p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Favorites</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.favoriteItems}</p>
                  </div>
                  <div className="p-3 bg-red-100 rounded-full">
                    <Heart className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="card p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Orders</p>
                    <p className="text-2xl font-bold text-gray-900">2</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Orders */}
              <div className="lg:col-span-2">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
                    <Link href="/orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                      View All
                    </Link>
                  </div>
                  
                  <div className="space-y-4">
                    {stats.recentOrders.map((order: any) => (
                      <div key={order.id} className="border border-gray-200 rounded-2xl p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-primary-100 rounded-full">
                              <Package className="h-4 w-4 text-primary-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">Order #{order.id}</p>
                              <p className="text-sm text-gray-500">{order.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">${order.total}</p>
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">
                          {order.items.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions & Profile */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="card p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                  <div className="space-y-3">
                    <Link href="/catalog" className="flex items-center p-3 rounded-2xl hover:bg-primary-50 transition-colors group">
                      <div className="p-2 bg-primary-100 rounded-full mr-3 group-hover:bg-primary-200">
                        <ShoppingBag className="h-4 w-4 text-primary-600" />
                      </div>
                      <span className="text-gray-700 group-hover:text-primary-700">Browse Catalog</span>
                      <ArrowRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-primary-600" />
                    </Link>
                    
                    <Link href="/favorites" className="flex items-center p-3 rounded-2xl hover:bg-red-50 transition-colors group">
                      <div className="p-2 bg-red-100 rounded-full mr-3 group-hover:bg-red-200">
                        <Heart className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="text-gray-700 group-hover:text-red-700">My Favorites</span>
                      <ArrowRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-red-600" />
                    </Link>
                    
                    <Link href="/orders" className="flex items-center p-3 rounded-2xl hover:bg-blue-50 transition-colors group">
                      <div className="p-2 bg-blue-100 rounded-full mr-3 group-hover:bg-blue-200">
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-700 group-hover:text-blue-700">Order History</span>
                      <ArrowRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-blue-600" />
                    </Link>
                    
                    <Link href="/profile" className="flex items-center p-3 rounded-2xl hover:bg-gray-50 transition-colors group">
                      <div className="p-2 bg-gray-100 rounded-full mr-3 group-hover:bg-gray-200">
                        <Settings className="h-4 w-4 text-gray-600" />
                      </div>
                      <span className="text-gray-700 group-hover:text-gray-700">Account Settings</span>
                      <ArrowRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-gray-600" />
                    </Link>
                  </div>
                </div>

                {/* Profile Summary */}
                <div className="card p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Summary</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Member Since</span>
                      <span className="text-gray-900 font-medium">Jan 2024</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Profile Complete</span>
                      <span className="text-green-600 font-medium">85%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Loyalty Status</span>
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                        <Star className="h-3 w-3 mr-1" />
                        Gold
                      </span>
                    </div>
                  </div>
                  <Link href="/profile" className="btn-primary w-full mt-4 justify-center">
                    Update Profile
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
