import React, { useState } from 'react';
import { Search, Bell, MessageCircle, User, Film, Users, Menu, X, Newspaper, Sparkles, ShoppingBag, Star, Target, Briefcase, Crown, Radio, Instagram } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const navigationItems = [
    { id: 'discover', label: 'Discover', icon: Film },
    { id: 'network', label: 'Network', icon: Users },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, requiresSubscription: false }, // Browse is free
    { id: 'rooms', label: 'Rooms', icon: Radio },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'advertisers', label: 'Advertisers', icon: Target },
    { id: 'merch', label: 'Merch', icon: ShoppingBag },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => onViewChange('home')}
            className="flex items-center cursor-pointer group flex-shrink-0"
          >
            <div className="relative group-hover:scale-105 transition-transform duration-300">
              <img 
                src="https://i.imgur.com/VMYgyQs.png" 
                alt="CNTPRODB Logo"
                className="h-16 w-16 rounded-xl object-cover shadow-md group-hover:shadow-lg transition-all duration-300 border-2 border-gray-200"
                onError={(e) => {
                  console.log('Logo failed to load');
                  // Show fallback instead of hiding
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9InVybCgjZ3JhZGllbnQwX2xpbmVhcl8xXzEpIi8+CjxwYXRoIGQ9Ik0yMCAyMEg0NFY0NEgyMFYyMFoiIGZpbGw9IndoaXRlIiBmaWxsLW9wYWNpdHk9IjAuOSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudDBfbGluZWFyXzFfMSIgeDE9IjAiIHkxPSIwIiB4Mj0iNjQiIHkyPSI2NCI+CjxzdG9wIHN0b3AtY29sb3I9IiNGRjc5NDMiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRkY1NzIyIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+';
                }}
                onLoad={() => console.log('Logo loaded successfully')}
              />
            </div>
            
            <div className="ml-4">
              <div className="flex items-baseline space-x-1">
                <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
                  CNTPRO
                </h1>
                <h1 className="text-2xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 bg-clip-text text-transparent tracking-tight">
                  DB
                </h1>
              </div>
              <div className="flex items-center space-x-1">
                <p className="text-xs text-gray-500 font-bold tracking-wider uppercase">celebrated</p>
                <Star className="h-2 w-2 text-yellow-500 fill-current" />
                <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">not tolerated</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation - Fixed Container */}
          <div className="hidden md:flex items-center flex-1 max-w-4xl mx-8">
            <div className="w-full overflow-hidden">
              <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide pb-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onViewChange(item.id)}
                      className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-200 font-medium whitespace-nowrap flex-shrink-0 ${
                        currentView === item.id
                          ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 shadow-sm border border-indigo-100'
                          : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-lg">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search talent, projects, or content..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50/50 backdrop-blur-sm transition-all duration-200 hover:bg-white focus:bg-white"
              />
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3 flex-shrink-0">
            {/* Instagram Link */}
            <a
              href="https://instagram.com/cntprodb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors p-2.5 rounded-xl hover:bg-gray-50"
              title="Follow us on Instagram @cntprodb"
            >
              <Instagram className="h-5 w-5" />
            </a>

            {/* Subscription Status */}
            {!isSubscribed && (
              <button 
                onClick={() => onViewChange('subscription')}
                className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 text-sm"
              >
                <Crown className="h-4 w-4" />
                <span>Upgrade</span>
              </button>
            )}
            
            <button className="relative p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-xl transition-all duration-200">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                3
              </span>
            </button>
            <button className="p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-xl transition-all duration-200">
              <MessageCircle className="h-5 w-5" />
            </button>
            <button
              onClick={() => onViewChange('profile')}
              className="flex items-center space-x-2 p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-xl transition-all duration-200"
            >
              <div className="h-9 w-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
                <User className="h-4 w-4 text-white" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-indigo-600 rounded-xl hover:bg-gray-50 transition-all duration-200"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 py-4">
            <div className="space-y-2">
              {/* Instagram Link for mobile */}
              <a
                href="https://instagram.com/cntprodb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:text-pink-600 hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                <Instagram className="h-4 w-4" />
                <span>Follow @cntprodb</span>
              </a>

              {/* Subscription CTA for mobile */}
              {!isSubscribed && (
                <button
                  onClick={() => {
                    onViewChange('subscription');
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold mb-4"
                >
                  <Crown className="h-4 w-4" />
                  <span>Upgrade to Pro</span>
                </button>
              )}
              
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                      currentView === item.id
                        ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-100'
                        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}