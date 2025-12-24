import React from 'react';
import { Play, TrendingUp, Siren as Fire, Eye, Heart, Share2, Instagram } from 'lucide-react';

interface HomePageProps {
  onViewChange: (view: string) => void;
}

export default function HomePage({ onViewChange }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with YouTube-Style Banner */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Video Banner */}
            <div className="lg:col-span-2">
              <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
                <img 
                  src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop" 
                  alt="Featured Video"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="bg-white bg-opacity-90 rounded-full p-6 group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-12 h-12 text-indigo-600 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    EXCLUSIVE
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                  28:45
                </div>
              </div>
              
              <div className="mt-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  Behind the Scenes: Marvel's Latest VFX Breakdown
                </h1>
                <p className="text-gray-600 mb-4">
                  Go inside the making of the most spectacular visual effects sequences with industry-leading VFX supervisors and artists.
                </p>
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>2.3M views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>89K</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </div>
                  <span>2 hours ago</span>
                </div>
              </div>
            </div>

            {/* Trending Section - WorldStar Style */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-purple-600 via-indigo-700 to-purple-800 rounded-xl p-6 text-white shadow-xl">
                <div className="flex items-center space-x-2 mb-6">
                  <Fire className="w-6 h-6 text-yellow-400" />
                  <h2 className="text-xl font-bold">TRENDING NOW</h2>
                  <Fire className="w-6 h-6 text-yellow-400" />
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: "Director EXPOSES Studio Politics", views: "890K", time: "4 hours ago", category: "EXCLUSIVE", rank: 1 },
                    { title: "A-List Actor's SHOCKING Confession", views: "1.2M", time: "6 hours ago", category: "VIRAL", rank: 2 },
                    { title: "$100M Movie Budget Breakdown", views: "756K", time: "8 hours ago", category: "INDUSTRY", rank: 3 },
                    { title: "INSANE Camera Rig Setup", views: "543K", time: "12 hours ago", category: "TECH", rank: 4 }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-white bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all cursor-pointer group">
                      <div className="flex-shrink-0">
                        <span className="bg-yellow-400 text-black font-bold text-sm px-2 py-1 rounded-full">
                          #{item.rank}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            item.category === 'EXCLUSIVE' ? 'bg-purple-600' :
                            item.category === 'VIRAL' ? 'bg-pink-600' :
                            item.category === 'INDUSTRY' ? 'bg-indigo-600' :
                            'bg-cyan-600'
                          }`}>
                            {item.category}
                          </span>
                        </div>
                        <h3 className="font-semibold text-sm leading-tight group-hover:text-yellow-300 transition-colors">
                          {item.title}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1 text-xs text-gray-300">
                          <span>{item.views} views</span>
                          <span>•</span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => onViewChange('video')}
                  className="w-full mt-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-3 px-4 rounded-lg hover:shadow-lg hover:shadow-yellow-400/25 transition-all duration-300"
                >
                  VIEW ALL VIDEOS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Where Talent is Celebrated
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              The entertainment industry database where professionals connect, discover opportunities, and showcase creative work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onViewChange('jobs')}
                className="bg-white text-indigo-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-colors shadow-lg"
              >
                Find Your Next Role
              </button>
              <button 
                onClick={() => onViewChange('network')}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-indigo-900 transition-colors"
              >
                Start Networking
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Find Jobs",
              description: "Discover opportunities in film, TV, music, and digital media",
              icon: "🎬",
              action: () => onViewChange('jobs')
            },
            {
              title: "Network",
              description: "Connect with directors, producers, actors, and crew members",
              icon: "🤝",
              action: () => onViewChange('network')
            },
            {
              title: "Showcase Work",
              description: "Build your portfolio and get discovered by industry professionals",
              icon: "⭐",
              action: () => onViewChange('discover')
            },
            {
              title: "Learn & Grow",
              description: "Access exclusive content, tutorials, and industry insights",
              icon: "📚",
              action: () => onViewChange('video')
            }
          ].map((feature, index) => (
            <div 
              key={index}
              onClick={feature.action}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram CTA Section */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 text-center text-white">
            <Instagram className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Follow @cntprodb</h2>
            <p className="text-xl mb-6 text-purple-100">
              Get behind-the-scenes content, community highlights, and exclusive updates
            </p>
            <a 
              href="https://instagram.com/cntprodb" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-colors shadow-lg"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow on Instagram</span>
            </a>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Elevate Your Career?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of entertainment professionals who are already using CNTPRODB to advance their careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onViewChange('jobs')}
              className="bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-indigo-700 transition-colors"
            >
              Browse Opportunities
            </button>
            <a 
              href="https://instagram.com/cntprodb" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-full font-semibold text-lg hover:border-white hover:text-white transition-colors inline-flex items-center space-x-2"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow @cntprodb</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}