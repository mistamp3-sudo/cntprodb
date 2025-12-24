import React, { useState, useEffect } from 'react';
import { Clock, Eye, MessageCircle, Share2, Bookmark, TrendingUp, Award, Users, Calendar, ChevronRight, Filter, Search, ExternalLink, Zap } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import { NewsArticle } from '../lib/supabase';

export default function NewsPage() {
  const { 
    articles, 
    categories, 
    loading, 
    error, 
    fetchArticles, 
    getFeaturedArticles, 
    getTrendingArticles, 
    incrementViewCount, 
    searchArticles 
  } = useNews();
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredArticles, setFeaturedArticles] = useState<NewsArticle[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);

  useEffect(() => {
    const loadFeaturedContent = async () => {
      const featured = await getFeaturedArticles(2);
      const trending = await getTrendingArticles(5);
      setFeaturedArticles(featured);
      setTrendingTopics(trending.map(article => ({
        topic: article.title.split(':')[0] || article.title.substring(0, 30),
        posts: article.engagement_score || 0
      })));
    };

    loadFeaturedContent();
  }, []);

  const handleCategoryChange = (categorySlug: string) => {
    setActiveCategory(categorySlug);
    fetchArticles(categorySlug === 'all' ? undefined : categorySlug);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchArticles(searchQuery.trim());
    } else {
      fetchArticles(activeCategory === 'all' ? undefined : activeCategory);
    }
  };

  const handleArticleClick = (articleId: string, sourceUrl: string) => {
    incrementViewCount(articleId);
    window.open(sourceUrl, '_blank', 'noopener,noreferrer');
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return '1 day ago';
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  const getCategoryIcon = (iconName: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      'zap': Zap,
      'briefcase': Users,
      'award': Award,
      'trophy': Award,
      'cpu': TrendingUp,
      'trending-up': TrendingUp,
      'users': Users
    };
    return iconMap[iconName] || TrendingUp;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto text-center">
          <div className="text-red-500 mb-4">
            <TrendingUp className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load News</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Industry News</h1>
          
          {/* Search and Filter */}
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search news, topics, or sources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button 
              type="submit"
              className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
            >
              <Search className="h-5 w-5" />
              <span className="font-medium">Search</span>
            </button>
          </form>

          {/* Categories */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="font-medium">All News</span>
            </button>
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.icon);
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    activeCategory === category.slug
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={{ 
                    backgroundColor: activeCategory === category.slug ? category.color : undefined,
                    borderColor: activeCategory === category.slug ? category.color : undefined
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Articles */}
            {featuredArticles.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Stories</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {featuredArticles.map((article) => (
                    <article 
                      key={article.id} 
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                      onClick={() => handleArticleClick(article.id, article.source_url)}
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={article.image_url || "https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=1200"} 
                          alt={article.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                        
                        {/* Featured Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Featured
                          </span>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <div className="flex items-center space-x-2 mb-3">
                            <span className="bg-purple-600 px-2 py-1 rounded text-sm font-medium">
                              {article.category}
                            </span>
                            <span className="text-sm opacity-90">{formatTimeAgo(article.published_at)}</span>
                          </div>
                          <h2 className="text-xl font-bold mb-2 leading-tight line-clamp-2">
                            {article.title}
                          </h2>
                          <p className="text-sm opacity-90 line-clamp-2">
                            {article.excerpt || article.ai_summary}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading latest news...</p>
              </div>
            )}

            {/* Articles Grid */}
            {!loading && articles.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {articles.map((article) => (
                    <article 
                      key={article.id} 
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                      onClick={() => handleArticleClick(article.id, article.source_url)}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={article.image_url || "https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=800"} 
                          alt={article.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        
                        {/* Category Badge */}
                        <div className="absolute top-3 left-3">
                          <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {article.category}
                          </span>
                        </div>

                        {/* Trending Badge */}
                        {article.is_trending && (
                          <div className="absolute top-3 right-3">
                            <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </span>
                          </div>
                        )}

                        {/* External Link Icon */}
                        <div className="absolute bottom-3 right-3">
                          <ExternalLink className="h-4 w-4 text-white/80" />
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-purple-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {article.excerpt || article.ai_summary || 'Click to read the full article on the original source.'}
                        </p>

                        {/* Source and Meta */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-900">{article.source_name}</span>
                            {article.author && (
                              <>
                                <span className="text-gray-400">•</span>
                                <span className="text-gray-600">{article.author}</span>
                              </>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{formatTimeAgo(article.published_at)}</div>
                        </div>

                        {/* Tags */}
                        {article.tags && article.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {article.tags.slice(0, 3).map((tag, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Stats and Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{formatNumber(article.view_count)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="h-4 w-4" />
                              <span>{article.comment_count}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button 
                              className="text-gray-400 hover:text-purple-600 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                // Handle bookmark
                              }}
                            >
                              <Bookmark className="h-4 w-4" />
                            </button>
                            <button 
                              className="text-gray-400 hover:text-purple-600 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigator.share?.({ 
                                  title: article.title, 
                                  url: article.source_url 
                                });
                              }}
                            >
                              <Share2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {!loading && articles.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Articles Found</h3>
                  <p className="text-gray-600 mb-4">
                    {searchQuery ? 
                      `No articles found for "${searchQuery}". Try different keywords.` :
                      'No articles available in this category yet.'
                    }
                  </p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                      fetchArticles();
                    }}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    View All News
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Trending Topics */}
            {trendingTopics.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 text-purple-600 mr-2" />
                  Trending Topics
                </h3>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div>
                        <div className="font-medium text-gray-900">#{topic.topic}</div>
                        <div className="text-sm text-gray-500">{formatNumber(topic.posts)} engagement</div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Industry Events */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 text-purple-600 mr-2" />
                Upcoming Events
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-600 pl-4">
                  <div className="font-medium text-gray-900">Sundance Film Festival</div>
                  <div className="text-sm text-gray-500">Jan 18-28, 2024</div>
                  <div className="text-sm text-purple-600 mt-1">Park City, Utah</div>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <div className="font-medium text-gray-900">Cannes Film Festival</div>
                  <div className="text-sm text-gray-500">May 14-25, 2024</div>
                  <div className="text-sm text-purple-600 mt-1">Cannes, France</div>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <div className="font-medium text-gray-900">Toronto International Film Festival</div>
                  <div className="text-sm text-gray-500">Sep 5-15, 2024</div>
                  <div className="text-sm text-purple-600 mt-1">Toronto, Canada</div>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
              <p className="text-purple-100 text-sm mb-4">
                Get the latest industry news and insights delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-300 focus:outline-none"
                />
                <button className="w-full bg-white text-purple-600 py-2 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}