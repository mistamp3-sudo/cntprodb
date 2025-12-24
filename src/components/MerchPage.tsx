import React, { useState } from 'react';
import { ShoppingBag, Shirt, Coffee, Zap, Star, Heart, Share2, Filter, Search, ArrowRight, Package, Truck, RotateCcw, Shield } from 'lucide-react';

export default function MerchPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'home', label: 'Home & Office' },
    { id: 'limited', label: 'Limited Edition' }
  ];

  const products = [
    {
      id: 1,
      name: "CNT Signature Hoodie",
      description: "Premium quality hoodie with embroidered CNT logo. Made from 100% organic cotton for ultimate comfort.",
      price: 65,
      originalPrice: 85,
      image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "apparel",
      colors: ["Black", "Navy", "Charcoal", "Forest Green"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      bestseller: true,
      rating: 4.8,
      reviews: 124,
      inStock: true,
      tags: ["hoodie", "premium", "organic"]
    },
    {
      id: 2,
      name: "Director's Coffee Mug",
      description: "Start your day like a pro with our premium ceramic mug. Perfect for those early morning shoots.",
      price: 25,
      originalPrice: null,
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "home",
      colors: ["White", "Black", "Navy"],
      sizes: ["11oz", "15oz"],
      bestseller: false,
      rating: 4.6,
      reviews: 89,
      inStock: true,
      tags: ["mug", "ceramic", "coffee"]
    },
    {
      id: 3,
      name: "CNT Crew T-Shirt",
      description: "Comfortable cotton tee for the creative professional. Soft, breathable, and built to last.",
      price: 35,
      originalPrice: 45,
      image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "apparel",
      colors: ["Black", "White", "Navy", "Gray", "Burgundy"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      bestseller: false,
      rating: 4.7,
      reviews: 156,
      inStock: true,
      tags: ["t-shirt", "cotton", "comfortable"]
    },
    {
      id: 4,
      name: "Limited Edition Poster Set",
      description: "Inspirational quotes for your creative space. Set of 3 premium prints on museum-quality paper.",
      price: 45,
      originalPrice: null,
      image: "https://images.pexels.com/photos/1762851/pexels-photo-1762851.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "limited",
      colors: ["Set of 3"],
      sizes: ["18x24 inches"],
      bestseller: true,
      rating: 4.9,
      reviews: 67,
      inStock: true,
      tags: ["poster", "art", "limited", "inspiration"]
    },
    {
      id: 5,
      name: "CNT Baseball Cap",
      description: "Classic baseball cap with embroidered logo. Adjustable fit for all-day comfort.",
      price: 28,
      originalPrice: null,
      image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "accessories",
      colors: ["Black", "Navy", "White", "Khaki"],
      sizes: ["One Size"],
      bestseller: false,
      rating: 4.5,
      reviews: 92,
      inStock: true,
      tags: ["cap", "hat", "adjustable"]
    },
    {
      id: 6,
      name: "CNT Laptop Sleeve",
      description: "Protect your gear with our premium laptop sleeve. Water-resistant and padded for maximum protection.",
      price: 42,
      originalPrice: null,
      image: "https://images.pexels.com/photos/205316/pexels-photo-205316.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "accessories",
      colors: ["Black", "Gray", "Navy"],
      sizes: ["13 inch", "15 inch", "16 inch"],
      bestseller: false,
      rating: 4.7,
      reviews: 78,
      inStock: true,
      tags: ["laptop", "sleeve", "protection"]
    },
    {
      id: 7,
      name: "CNT Tote Bag",
      description: "Eco-friendly canvas tote bag perfect for carrying scripts, equipment, or everyday essentials.",
      price: 22,
      originalPrice: 30,
      image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "accessories",
      colors: ["Natural", "Black", "Navy"],
      sizes: ["One Size"],
      bestseller: false,
      rating: 4.4,
      reviews: 134,
      inStock: true,
      tags: ["tote", "bag", "eco-friendly"]
    },
    {
      id: 8,
      name: "CNT Premium Notebook",
      description: "High-quality notebook for capturing your creative ideas. Dotted pages, premium paper, hardcover.",
      price: 18,
      originalPrice: null,
      image: "https://images.pexels.com/photos/1925536/pexels-photo-1925536.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "home",
      colors: ["Black", "Navy", "Forest Green"],
      sizes: ["A5"],
      bestseller: false,
      rating: 4.6,
      reviews: 203,
      inStock: true,
      tags: ["notebook", "journal", "premium"]
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) => `$${price}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <ShoppingBag className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">Official Merchandise</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Wear Your
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Creative Pride
              </span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
              Show the world you're part of a community where talent is celebrated. 
              Premium quality merchandise for the creative professional.
            </p>
            
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-transparent bg-white/10 backdrop-blur-sm text-white placeholder-white/70"
                />
              </div>
              <button className="flex items-center space-x-2 px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition-colors">
                <Filter className="h-5 w-5" />
                <span className="font-medium">Filter</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto pb-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full whitespace-nowrap transition-all font-medium ${
                activeCategory === category.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col space-y-2">
                    {product.bestseller && (
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                        <Zap className="h-3 w-3" />
                        <span>BESTSELLER</span>
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        SALE
                      </span>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>

                  {/* Colors */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Available in {product.colors.length} colors</p>
                    <div className="flex space-x-1">
                      {product.colors.slice(0, 4).map((color, index) => (
                        <div 
                          key={index} 
                          className="w-6 h-6 rounded-full border-2 border-gray-200 bg-gray-100 flex items-center justify-center"
                          title={color}
                        >
                          <div className={`w-4 h-4 rounded-full ${
                            color === 'Black' ? 'bg-black' :
                            color === 'White' ? 'bg-white border border-gray-300' :
                            color === 'Navy' ? 'bg-blue-900' :
                            color === 'Gray' ? 'bg-gray-500' :
                            color === 'Charcoal' ? 'bg-gray-700' :
                            color === 'Forest Green' ? 'bg-green-800' :
                            color === 'Burgundy' ? 'bg-red-800' :
                            color === 'Khaki' ? 'bg-yellow-700' :
                            'bg-gray-400'
                          }`}></div>
                        </div>
                      ))}
                      {product.colors.length > 4 && (
                        <span className="text-xs text-gray-500 self-center">+{product.colors.length - 4}</span>
                      )}
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-indigo-600">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                    <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-500/25 transform hover:-translate-y-1 transition-all duration-200 flex items-center space-x-2">
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose CNT Merchandise?</h3>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose CNTPRODB Merchandise?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-indigo-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-indigo-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Premium Quality</h4>
              <p className="text-gray-600 text-sm">Only the finest materials and craftsmanship for our community</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Free Shipping</h4>
              <p className="text-gray-600 text-sm">Free shipping on all orders over $75 worldwide</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Easy Returns</h4>
              <p className="text-gray-600 text-sm">30-day hassle-free returns and exchanges</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Secure Checkout</h4>
              <p className="text-gray-600 text-sm">Your payment information is always protected</p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Stay Updated on New Releases</h3>
          <p className="text-indigo-100 mb-6">Be the first to know about new merchandise, exclusive designs, and special offers.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white/50 focus:outline-none"
            />
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
              <span>Subscribe</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}