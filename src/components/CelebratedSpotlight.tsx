import React, { useState, useEffect } from 'react';
import { Star, Award, Calendar, Users, Heart, Share2, ChevronLeft, ChevronRight, Crown, Sparkles, Trophy, Camera, Film, Mic, Palette, Zap, ArrowRight, Settings, Bot } from 'lucide-react';
import { spotlightAI, SpotlightPerson } from '../lib/spotlightAI';

export default function CelebratedSpotlight() {
  const [currentSpotlight, setCurrentSpotlight] = useState<SpotlightPerson | null>(null);
  const [upcomingSpotlights, setUpcomingSpotlights] = useState<SpotlightPerson[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'all' | 'celebrity' | 'user'>('all');
  const [loading, setLoading] = useState(true);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [aiInsights, setAIInsights] = useState<any>(null);

  useEffect(() => {
    loadSpotlightData();
  }, []);

  const loadSpotlightData = async () => {
    try {
      setLoading(true);
      const current = await spotlightAI.getCurrentSpotlight();
      const upcoming = await spotlightAI.getUpcomingSpotlights(5);
      
      setCurrentSpotlight(current);
      setUpcomingSpotlights(upcoming);
    } catch (error) {
      console.error('Error loading spotlight data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAIInsights = async () => {
    try {
      const insights = await spotlightAI.getAIInsights();
      setAIInsights(insights);
      setShowAIInsights(true);
    } catch (error) {
      console.error('Error loading AI insights:', error);
    }
  };

  const handleRotateSpotlight = async () => {
    try {
      setLoading(true);
      await spotlightAI.rotateSpotlight();
      await loadSpotlightData();
    } catch (error) {
      console.error('Error rotating spotlight:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSpotlights = upcomingSpotlights.filter(person => 
    activeTab === 'all' || person.category === activeTab
  );

  const displaySpotlight = currentSpotlight || (filteredSpotlights.length > 0 ? filteredSpotlights[currentIndex] : null);

  const nextPerson = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredSpotlights.length);
  };

  const prevPerson = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredSpotlights.length) % filteredSpotlights.length);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'celebrity': return Crown;
      case 'user': return Users;
      default: return Star;
    }
  };

  const formatNumber = (num: string | number) => {
    if (typeof num === 'string') return num;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-indigo-100">Loading this week's celebrated spotlight...</p>
        </div>
      </div>
    );
  }

  if (!displaySpotlight) {
    return (
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">No Spotlight Available</h3>
          <p className="text-indigo-100 mb-6">Our AI is working on finding the next person to celebrate!</p>
          <button 
            onClick={handleRotateSpotlight}
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
          >
            Generate New Spotlight
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 text-white overflow-hidden">
      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="h-8 w-8 text-yellow-400 animate-pulse" />
            <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">Weekly Feature</span>
            {currentSpotlight?.aiGenerated && (
              <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                <Bot className="h-4 w-4 text-cyan-400" />
                <span className="text-cyan-400 text-xs font-medium">AI Curated</span>
              </div>
            )}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Celebrated
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
              Spotlight
            </span>
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Every week, our database AI discovers and celebrates remarkable individuals 
            in the entertainment industry who inspire us all.
          </p>
        </div>

        {/* AI Controls */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={loadAIInsights}
            className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all"
          >
            <Bot className="h-4 w-4" />
            <span className="text-sm font-medium">AI Insights</span>
          </button>
          <button
            onClick={handleRotateSpotlight}
            className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all"
          >
            <Settings className="h-4 w-4" />
            <span className="text-sm font-medium">Rotate Now</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center space-x-4 mb-8">
          {[
            { id: 'all', label: 'All', icon: Star },
            { id: 'celebrity', label: 'Celebrities', icon: Crown },
            { id: 'user', label: 'Community', icon: Users }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setCurrentIndex(0);
                }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white backdrop-blur-sm'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Spotlight */}
      <div className="relative">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={displaySpotlight.coverImage} 
            alt={displaySpotlight.name}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 via-indigo-900/80 to-pink-900/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Person Info */}
            <div className="space-y-8">
              {/* Week Badge */}
              <div className="flex items-center space-x-4">
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Calendar className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">Week of {displaySpotlight.weekOf}</span>
                </div>
                {displaySpotlight.aiGenerated && (
                  <div className="inline-flex items-center space-x-2 bg-cyan-500/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Bot className="h-4 w-4 text-cyan-400" />
                    <span className="text-sm font-medium text-cyan-400">AI Generated</span>
                  </div>
                )}
              </div>

              {/* Name and Role */}
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-4xl md:text-5xl font-bold">{displaySpotlight.name}</h3>
                  {displaySpotlight.verified && (
                    <div className="bg-blue-500 rounded-full p-1">
                      <Star className="h-6 w-6 text-white fill-current" />
                    </div>
                  )}
                </div>
                <p className="text-2xl text-yellow-400 font-semibold mb-4">{displaySpotlight.role}</p>
                
                {/* Category Badge */}
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 py-2 rounded-full">
                  {React.createElement(getCategoryIcon(displaySpotlight.category), { className: "h-4 w-4" })}
                  <span className="font-semibold capitalize">{displaySpotlight.category}</span>
                </div>
              </div>

              {/* Celebrating For */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="text-lg font-semibold mb-3 flex items-center">
                  <Trophy className="h-5 w-5 text-yellow-400 mr-2" />
                  Celebrating For
                </h4>
                <p className="text-indigo-100 leading-relaxed">{displaySpotlight.celebratingFor}</p>
              </div>

              {/* Quote */}
              <blockquote className="border-l-4 border-yellow-400 pl-6 py-4">
                <p className="text-lg italic text-indigo-100 leading-relaxed mb-3">
                  "{displaySpotlight.quote}"
                </p>
                <cite className="text-yellow-400 font-medium">— {displaySpotlight.name}</cite>
              </blockquote>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">{displaySpotlight.stats.projects}</div>
                  <div className="text-sm text-indigo-200">Projects</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">{displaySpotlight.stats.awards}</div>
                  <div className="text-sm text-indigo-200">Awards</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">{displaySpotlight.stats.followers}</div>
                  <div className="text-sm text-indigo-200">Followers</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">{displaySpotlight.stats.yearsActive}</div>
                  <div className="text-sm text-indigo-200">Years Active</div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {displaySpotlight.tags.map((tag, index) => (
                  <span key={index} className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Content */}
            <div className="space-y-6">
              {/* Main Image */}
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src={displaySpotlight.image} 
                    alt={displaySpotlight.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-4 rounded-2xl shadow-xl">
                  <Crown className="h-8 w-8" />
                </div>
              </div>

              {/* Featured Project */}
              {displaySpotlight.featuredProject && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <h4 className="text-lg font-semibold mb-4 flex items-center">
                    <Film className="h-5 w-5 text-yellow-400 mr-2" />
                    Featured Work
                  </h4>
                  <div className="flex space-x-4">
                    <img 
                      src={displaySpotlight.featuredProject.image} 
                      alt={displaySpotlight.featuredProject.title}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h5 className="font-semibold text-white mb-1">{displaySpotlight.featuredProject.title}</h5>
                      <p className="text-sm text-yellow-400 mb-2">{displaySpotlight.featuredProject.type}</p>
                      <p className="text-sm text-indigo-200">{displaySpotlight.featuredProject.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Achievements */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="text-lg font-semibold mb-4 flex items-center">
                  <Award className="h-5 w-5 text-yellow-400 mr-2" />
                  Recent Achievements
                </h4>
                <ul className="space-y-2">
                  {displaySpotlight.achievements.slice(0, 3).map((achievement, index) => (
                    <li key={index} className="flex items-center text-indigo-100">
                      <Star className="h-4 w-4 text-yellow-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Navigation */}
          {filteredSpotlights.length > 1 && (
            <div className="flex items-center justify-between mt-12">
              <button
                onClick={prevPerson}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Previous</span>
              </button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {filteredSpotlights.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex ? 'bg-yellow-400' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextPerson}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all"
              >
                <span>Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Social Actions */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all">
              <Heart className="h-4 w-4" />
              <span>Celebrate</span>
            </button>
            <button className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
            {displaySpotlight.category === 'user' && (
              <button className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:shadow-lg transition-all">
                <Users className="h-4 w-4" />
                <span>Connect</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Know Someone Who Should Be Celebrated?</h3>
          <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
            Our AI analyzes nominations and community activity to find exceptional individuals who deserve recognition.
          </p>
          <button className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto">
            <Star className="h-4 w-4" />
            <span>Submit Nomination</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* AI Insights Modal */}
      {showAIInsights && aiInsights && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Bot className="h-6 w-6 text-cyan-600" />
                  <h3 className="text-2xl font-bold text-gray-900">AI Spotlight Insights</h3>
                </div>
                <button 
                  onClick={() => setShowAIInsights(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Recommendations</h4>
                  <ul className="space-y-2">
                    {aiInsights.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-700">
                        <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Industry Trends</h4>
                  <ul className="space-y-2">
                    {aiInsights.trends.map((trend: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-700">
                        <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{trend}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Upcoming Opportunities</h4>
                  <ul className="space-y-2">
                    {aiInsights.upcomingOpportunities.map((opp: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-700">
                        <Calendar className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}