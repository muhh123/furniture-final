'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star, Home } from 'lucide-react';
import { useCart, CartProvider } from '../../contexts/CartContext';
import { auth } from '../../utils/auth';
import { useRouter } from 'next/navigation';

// Dummy product data
const products = [
  {
    id: '1',
    name: 'Modern Sofa',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    description: 'Comfortable modern sofa perfect for any living room',
    category: 'Seating',
    rating: 4.5,
    reviews: 124
  },
  {
    id: '2',
    name: 'Dining Table',
    price: 649.99,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=400&fit=crop',
    description: 'Elegant wooden dining table for family gatherings',
    category: 'Tables',
    rating: 4.8,
    reviews: 89
  },
  {
    id: '3',
    name: 'Office Chair',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    description: 'Ergonomic office chair for maximum comfort',
    category: 'Seating',
    rating: 4.3,
    reviews: 156
  },
  {
    id: '4',
    name: 'Coffee Table',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=400&fit=crop',
    description: 'Stylish coffee table with storage space',
    category: 'Tables',
    rating: 4.6,
    reviews: 73
  },
  {
    id: '5',
    name: 'Bookshelf',
    price: 549.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    description: 'Spacious bookshelf for your home library',
    category: 'Storage',
    rating: 4.4,
    reviews: 92
  },
  {
    id: '6',
    name: 'Bed Frame',
    price: 799.99,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=400&fit=crop',
    description: 'Sturdy wooden bed frame with headboard',
    category: 'Bedroom',
    rating: 4.7,
    reviews: 108
  },
  {
    id: '7',
    name: 'Wardrobe',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
    description: 'Large wardrobe with multiple compartments',
    category: 'Storage',
    rating: 4.5,
    reviews: 67
  },
  {
    id: '8',
    name: 'Side Table',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=400&fit=crop',
    description: 'Compact side table perfect for bedrooms',
    category: 'Tables',
    rating: 4.2,
    reviews: 45
  }
];

const categories = ['All', 'Seating', 'Tables', 'Storage', 'Bedroom'];

function CatalogContent() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [user, setUser] = useState<any>(null);
  const { addToCart } = useCart();
  const router = useRouter();

  // Check authentication status
  useEffect(() => {
    const currentUser = auth.getUser();
    setUser(currentUser);
  }, []);

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return a.name.localeCompare(b.name);
    }
  });



  const handleAddToCart = (product: any) => {
    if (!user) {
      router.push('/login');
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category
    });
    
    // Redirect to cart page after adding item
    router.push('/cart');
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation */}
        <nav className="flex items-center gap-6 mb-8">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium"
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
          <span className="text-gray-400">•</span>
          <span className="flex items-center gap-2 text-amber-600 font-medium">
            <ShoppingCart className="w-5 h-5" />
            Catalog
          </span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Product Catalog</h1>
          <p className="text-lg text-gray-600">Discover our collection of premium furniture</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-amber-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map(product => {
            return (
              <div key={product.id} className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-2 py-1 text-sm font-semibold text-amber-600">
                    ${product.price}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-amber-600 font-medium">{product.category}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{product.rating}</span>
                      <span className="text-sm text-gray-400">({product.reviews})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  
                  {/* Add to Cart Button */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-full transition-colors duration-200 font-medium"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-800">${product.price}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Main component with CartProvider wrapper
export default function CatalogPage() {
  return (
    <CartProvider>
      <CatalogContent />
    </CartProvider>
  );
}
