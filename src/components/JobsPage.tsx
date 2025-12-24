import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Calendar, DollarSign, Clock, Users, Star, Bookmark, Share2, Eye, Plus, Briefcase, Film, Tv, Camera, Mic, Palette, Zap, Award, TrendingUp, ChevronRight, Building, User, CheckCircle, AlertCircle, Lock, Crown, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CastingCall {
  id: string;
  title: string;
  posted_by: string;
  description: string;
  logline: string;
  roles: string[];
  genre: string;
  location: string;
  status: string;
  rate: string;
  submission_details: string;
  created_at: string;
  image_urls?: string[];
}

export default function JobsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [showPostJob, setShowPostJob] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [castingCalls, setCastingCalls] = useState<CastingCall[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = [
    { id: 'all', label: 'All Jobs', count: castingCalls.length, icon: Briefcase },
    { id: 'film', label: 'Film', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('film')).length, icon: Film },
    { id: 'television', label: 'Television', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('tv') || c.genre?.toLowerCase().includes('television')).length, icon: Tv },
    { id: 'commercial', label: 'Commercial', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('commercial')).length, icon: Zap },
    { id: 'music-video', label: 'Music Video', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('music')).length, icon: Mic },
    { id: 'theater', label: 'Theater', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('theater')).length, icon: Award },
    { id: 'digital', label: 'Digital Content', count: castingCalls.filter(c => c.genre?.toLowerCase().includes('digital')).length, icon: Camera }
  ];

  const locations = [
    'All Locations', 'Los Angeles, CA', 'New York, NY', 'Atlanta, GA', 'Vancouver, BC', 
    'Toronto, ON', 'London, UK', 'Sydney, AU', 'Remote'
  ];

  const budgetRanges = [
    'All Budgets', 'Under $1K', '$1K - $5K', '$5K - $15K', '$15K - $50K', 
    '$50K - $100K', '$100K - $500K', '$500K+', 'TBD'
  ];

  const subscriptionPlans = [
    {
      id: 'monthly',
      name: 'Monthly Pro',
      price: '$29',
      period: '/month',
      description: 'Perfect for active job seekers and occasional hirers',
      features: [
        'Apply to unlimited jobs',
        'Post up to 3 jobs per month',
        'Advanced search filters',
        'Direct messaging with employers',
        'Priority application status',
        'Job application analytics',
        'Save unlimited jobs'
      ],
      popular: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'annual',
      name: 'Annual Pro',
      price: '$199',
      period: '/year',
      originalPrice: '$348',
      description: 'Best value for serious professionals and production companies',
      features: [
        'All Monthly Pro features',
        'Post unlimited jobs',
        'Featured job listings',
        'Advanced candidate filtering',
        'Bulk messaging tools',
        'Detailed hiring analytics',
        'Priority customer support',
        'Early access to new features'
      ],
      popular: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for studios and large production companies',
      features: [
        'All Annual Pro features',
        'Custom job posting templates',
        'Team collaboration tools',
        'API access',
        'White-label solutions',
        'Dedicated account manager',
        'Custom integrations',
        'Volume discounts'
      ],
      popular: false,
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const jobs: any[] = [];

  useEffect(() => {
    loadCastingCalls();
  }, []);

  const loadCastingCalls = async () => {
    try {
      const { data, error } = await supabase
        .from('casting_calls')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCastingCalls(data || []);
    } catch (error) {
      console.error('Error loading casting calls:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesTab = activeTab === 'all' || job.type === activeTab;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = selectedLocation === 'all' || selectedLocation === 'All Locations' ||
                           job.location.includes(selectedLocation) ||
                           (selectedLocation === 'Remote' && job.remote);

    return matchesTab && matchesSearch && matchesLocation;
  });

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getTypeIcon = (type: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      'film': Film,
      'television': Tv,
      'commercial': Zap,
      'music-video': Mic,
      'theater': Award,
      'digital': Camera
    };
    return iconMap[type] || Briefcase;
  };

  const handlePostJob = () => {
    if (!isSubscribed) {
      setShowSubscriptionModal(true);
    } else {
      setShowPostJob(true);
    }
  };

  const handleApplyToJob = () => {
    if (!isSubscribed) {
      setShowSubscriptionModal(true);
    } else {
      // Handle job application
      alert('Application submitted!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Briefcase className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">Industry Jobs</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Find Your Next
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Creative Project
              </span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Discover opportunities where your talent is celebrated, not just tolerated. 
              Connect with productions that value creativity, professionalism, and collaboration.
            </p>

            {/* Subscription Notice */}
            {!isSubscribed && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto mb-8 border border-white/20">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <Crown className="h-6 w-6 text-yellow-400" />
                  <span className="text-yellow-400 font-semibold">Subscription Required</span>
                </div>
                <p className="text-indigo-100 mb-4">
                  To post jobs or apply to positions, upgrade to CNTPRODB Pro. 
                  Browse jobs and create your profile for free!
                </p>
                <button 
                  onClick={() => setShowSubscriptionModal(true)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  Upgrade to Pro
                </button>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">{castingCalls.length}</div>
                <div className="text-sm text-indigo-200">Active Jobs</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">{castingCalls.filter(c => {
                  const today = new Date();
                  const created = new Date(c.created_at);
                  return today.toDateString() === created.toDateString();
                }).length}</div>
                <div className="text-sm text-indigo-200">Posted Today</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">{castingCalls.filter(c => c.status === 'Pre-Production').length}</div>
                <div className="text-sm text-indigo-200">Pre-Production</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">{castingCalls.filter(c => c.rate === 'Paid').length}</div>
                <div className="text-sm text-indigo-200">Paid Roles</div>
              </div>
            </div>

            <button 
              onClick={handlePostJob}
              className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto"
            >
              {!isSubscribed && <Lock className="h-4 w-4" />}
              <Plus className="h-4 w-4" />
              <span>Post a Job {!isSubscribed && '(Pro)'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <select 
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {locations.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>

            <select 
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {budgetRanges.map((range) => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>

            <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">More Filters</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8 border-b border-gray-200 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label} ({tab.count})</span>
                </button>
              );
            })}
          </div>
        </div>


        {/* Casting Calls */}
        {castingCalls.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Film className="h-6 w-6 text-purple-500 mr-2" />
              Casting Calls
            </h2>
            <div className="space-y-6">
              {castingCalls.map((call) => (
                <div key={call.id} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-2 border-purple-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Film className="h-5 w-5 text-purple-600" />
                        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Casting Call</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{call.title}</h3>
                      <p className="text-gray-700 font-medium mb-2">Posted by: {call.posted_by}</p>

                      {call.image_urls && call.image_urls.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                          {call.image_urls.map((imageUrl, index) => (
                            <div key={index} className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                              <img
                                src={imageUrl}
                                alt={`${call.title} - Image ${index + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {call.logline && (
                        <div className="bg-white/60 rounded-xl p-4 mb-4">
                          <p className="text-sm font-medium text-gray-700 mb-1">Logline:</p>
                          <p className="text-gray-900 italic">{call.logline}</p>
                        </div>
                      )}

                      <p className="text-gray-700 mb-4 leading-relaxed">{call.description}</p>

                      {call.roles && call.roles.length > 0 && (
                        <div className="mb-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Roles:</p>
                          <div className="flex flex-wrap gap-2">
                            {call.roles.map((role, index) => (
                              <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        {call.genre && (
                          <div>
                            <p className="text-gray-500 font-medium">Genre</p>
                            <p className="text-gray-900">{call.genre}</p>
                          </div>
                        )}
                        {call.location && (
                          <div>
                            <p className="text-gray-500 font-medium">Location</p>
                            <p className="text-gray-900">{call.location}</p>
                          </div>
                        )}
                        {call.status && (
                          <div>
                            <p className="text-gray-500 font-medium">Status</p>
                            <p className="text-gray-900">{call.status}</p>
                          </div>
                        )}
                        {call.rate && (
                          <div>
                            <p className="text-gray-500 font-medium">Rate</p>
                            <p className="text-gray-900">{call.rate}</p>
                          </div>
                        )}
                      </div>

                      {call.submission_details && (
                        <div className="bg-white/60 rounded-xl p-4">
                          <p className="text-sm font-semibold text-gray-700 mb-1">How to Submit:</p>
                          <p className="text-gray-900">{call.submission_details}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-purple-200">
                    <div className="text-sm text-gray-600">
                      Posted {new Date(call.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-purple-600 transition-colors">
                        <Bookmark className="h-5 w-5" />
                      </button>
                      <button className="text-gray-400 hover:text-purple-600 transition-colors">
                        <Share2 className="h-5 w-5" />
                      </button>
                      <button
                        onClick={handleApplyToJob}
                        className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                      >
                        {!isSubscribed && <Lock className="h-3 w-3" />}
                        <span>Submit for Role</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Crown className="h-8 w-8 text-yellow-500" />
                  <span className="text-yellow-500 font-semibold tracking-wide uppercase text-sm">Upgrade to Pro</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Unlock Your Creative Potential
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Join thousands of professionals who have upgraded to CNTPRO Pro. 
                  Get unlimited access to job applications, posting, and premium features.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {subscriptionPlans.map((plan) => (
                  <div 
                    key={plan.id} 
                    className={`relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                      plan.popular ? 'ring-2 ring-purple-500 scale-105' : 'border border-gray-200'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                          <Sparkles className="h-3 w-3" />
                          <span>Most Popular</span>
                        </span>
                      </div>
                    )}
                    
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${plan.color} mb-6`}>
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <div className="flex items-baseline mb-4">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-600 ml-1">{plan.period}</span>
                      {plan.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">{plan.originalPrice}</span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <button className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/25' 
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}>
                      {plan.id === 'enterprise' ? 'Contact Sales' : 'Choose Plan'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button 
                  onClick={() => setShowSubscriptionModal(false)}
                  className="text-gray-500 hover:text-gray-700 font-medium"
                >
                  Continue browsing for free
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showPostJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Post a New Job</h3>
                <button 
                  onClick={() => setShowPostJob(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Cinematographer for Feature Film"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Type *
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                      <option>Select project type...</option>
                      <option>Feature Film</option>
                      <option>Television Series</option>
                      <option>Commercial</option>
                      <option>Music Video</option>
                      <option>Theater Production</option>
                      <option>Digital Content</option>
                      <option>Documentary</option>
                      <option>Short Film</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Los Angeles, CA"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Remote Work
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option>On-site only</option>
                        <option>Remote possible</option>
                        <option>Fully remote</option>
                        <option>Hybrid</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Budget Range *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option>Select budget range...</option>
                        <option>Under $1K</option>
                        <option>$1K - $5K</option>
                        <option>$5K - $15K</option>
                        <option>$15K - $50K</option>
                        <option>$50K - $100K</option>
                        <option>$100K - $500K</option>
                        <option>$500K+</option>
                        <option>TBD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 30 days, 6 months"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job Description *
                    </label>
                    <textarea
                      rows={6}
                      placeholder="Describe the project, role responsibilities, and what makes this opportunity special..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Requirements
                    </label>
                    <textarea
                      rows={4}
                      placeholder="List required skills, experience, equipment, etc..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., narrative, independent, drama, RED camera"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 mt-1">Separate tags with commas</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Working Environment
                    </label>
                    <div className="flex space-x-4">
                      <button className="flex-1 flex items-center justify-center space-x-2 p-4 border-2 border-green-200 rounded-xl hover:border-green-400 hover:bg-green-50 transition-colors">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-green-700">Celebrating Talent</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center space-x-2 p-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-colors">
                        <AlertCircle className="h-5 w-5 text-gray-600" />
                        <span className="font-medium text-gray-700">Standard Environment</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-200">
                <button 
                  onClick={() => setShowPostJob(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:shadow-lg transition-all duration-200">
                  Post Job
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}