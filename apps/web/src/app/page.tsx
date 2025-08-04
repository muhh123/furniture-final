'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  ArrowRight, 
  Star, 
  Shield, 
  Truck, 
  Award, 
  User, 
  LogOut,
  ShoppingCart,
  Plus,
  Menu,
  X
} from 'lucide-react';
import { auth } from '../utils/auth';
import { CartProvider, useCart } from '../contexts/CartContext';
import CartIcon from '../components/CartIcon';

// Separate component for the main content that uses cart context
function HomeContent() {
  const [user, setUser] = useState<any>(null);
  const { addToCart } = useCart();
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const currentUser = auth.getUser();
    setUser(currentUser);

    const handleStorageChange = () => {
      const updatedUser = auth.getUser();
      setUser(updatedUser);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    auth.logout();
    setUser(null);
  };

  const handleAddToCart = (product: any) => {
    if (!user) {
      // Redirect to login if not authenticated
      router.push('/login');
      return;
    }

    setAddingToCart(product.id);
    try {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
      console.log(`Added ${product.name} to cart`);
      
      // Redirect to cart page after adding item
      router.push('/cart');
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setAddingToCart(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">FurniStore</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/catalog" 
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                Catalog
              </Link>
              {user ? (
                <>
                  <CartIcon />
                  <Link 
                    href="/profile" 
                    className="text-gray-700 hover:text-primary-600 transition-colors flex items-center space-x-1"
                  >
                    <User className="h-5 w-5" />
                    <span>{user.firstName} {user.lastName}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 transition-colors flex items-center space-x-1"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-600 hover:text-primary-600 transition-colors">
                    Login
                  </Link>
                  <Link href="/register" className="btn-primary">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your Space with
              <span className="text-primary-600"> Premium Furniture</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover our curated collection of modern, comfortable, and stylish furniture 
              that brings elegance and functionality to every room in your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/catalog" className="btn-primary text-lg px-8 py-4">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/about" className="btn-secondary text-lg px-8 py-4">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose FurniStore?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're committed to providing you with the best furniture shopping experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">
                Every piece is crafted with premium materials and backed by our quality guarantee
              </p>
            </div>
            
            <div className="card p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Delivery</h3>
              <p className="text-gray-600">
                Complimentary white-glove delivery and setup for orders over $500
              </p>
            </div>
            
            <div className="card p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Design</h3>
              <p className="text-gray-600">
                Curated by interior design experts to ensure style and functionality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600">Discover our most popular furniture pieces</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { id: '1', name: 'Modern Sofa', price: 899.99, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', rating: 4.8 },
              { id: '2', name: 'Coffee Table', price: 299.99, image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400', rating: 4.6 },
              { id: '3', name: 'Dining Chair', price: 149.99, image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=400', rating: 4.7 },
              { id: '4', name: 'Bookshelf', price: 199.99, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', rating: 4.5 }
            ].map((product) => (
              <div key={product.id} className="card overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary-600">${product.price}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={addingToCart === product.id}
                      className="btn-primary text-sm px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {addingToCart === product.id ? (
                        'Adding...'
                      ) : (
                        <>
                          <Plus className="h-4 w-4 mr-1" />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/catalog" className="btn-secondary">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Home?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have created their dream spaces with our furniture
          </p>
          <Link href="/catalog" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition-colors inline-flex items-center">
            Start Shopping
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

// Main component with CartProvider wrapper
export default function HomePage() {
  return (
    <CartProvider>
      <HomeContent />
    </CartProvider>
  );
}
