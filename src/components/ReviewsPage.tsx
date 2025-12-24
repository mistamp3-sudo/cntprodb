import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, MessageCircle, Filter, Search, Award, Users, Calendar, Eye, Heart, Flag, CheckCircle, AlertTriangle, TrendingUp, User, Film, Briefcase, Clock, MapPin, Camera, Mic, Palette, Zap } from 'lucide-react';

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRating, setSelectedRating] = useState('all');
  const [showWriteReview, setShowWriteReview] = useState(false);

  const tabs = [
    { id: 'all', label: 'All Reviews', count: 1247 },
    { id: 'films', label: 'Films', count: 456 },
    { id: 'tv-shows', label: 'TV Shows', count: 234 },
    { id: 'commercials', label: 'Commercials', count: 157 },
    { id: 'music-videos', label: 'Music Videos', count: 89 },
    { id: 'documentaries', label: 'Documentaries', count: 67 }
  ];

  const reviews = [
    {
      id: 1,
      type: 'films',
      projectTitle: 'Midnight Dreams',
      projectType: 'Independent Feature Film',
      releaseYear: '2024',
      productionCompany: 'Visionary Studios',
      director: 'Sarah Chen',
      projectImage: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'Marcus Rodriguez',
      reviewerRole: 'Director of Photography',
      reviewerImage: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      workingExperience: 'celebrating',
      title: 'Exceptional Creative Collaboration and Professional Growth',
      content: 'Working on "Midnight Dreams" was a career-defining experience. Sarah Chen created an environment where every department head felt valued and heard. The 45-day shoot in Vancouver was challenging but incredibly rewarding. Daily creative meetings fostered genuine collaboration, and the director\'s vision was communicated clearly while leaving room for artistic input. This is what filmmaking should be - celebrating each craft, not just tolerating different perspectives.',
      shootDuration: '45 days',
      location: 'Vancouver, BC',
      budget: '$2.5M',
      date: '2 days ago',
      likes: 89,
      replies: 23,
      verified: true,
      celebrating: true,
      tags: ['Collaboration', 'Creative Freedom', 'Professional Growth', 'Clear Communication', 'Respectful Environment']
    },
    {
      id: 2,
      type: 'tv-shows',
      projectTitle: 'Urban Legends',
      projectType: 'Drama Series - Season 2',
      releaseYear: '2024',
      productionCompany: 'StreamMax Productions',
      director: 'Multiple Directors',
      projectImage: 'https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'Emma Thompson',
      reviewerRole: 'Script Supervisor',
      reviewerImage: 'https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4,
      workingExperience: 'celebrating',
      title: 'Well-Organized Production with Strong Support Systems',
      content: 'Season 2 of Urban Legends was a significant improvement from Season 1 in terms of crew treatment and workflow. The production team implemented better scheduling, provided proper meal breaks, and actually listened to department feedback. Working 12-hour days became manageable because of the supportive environment. The showrunner made it clear that crew well-being was a priority, not an afterthought.',
      shootDuration: '6 months',
      location: 'Atlanta, GA',
      budget: '$45M (season)',
      date: '1 week ago',
      likes: 67,
      replies: 18,
      verified: true,
      celebrating: true,
      tags: ['Work-Life Balance', 'Crew Support', 'Organized Production', 'Improved Conditions', 'Responsive Management']
    },
    {
      id: 3,
      type: 'films',
      projectTitle: 'The Last Stand',
      projectType: 'Action Feature Film',
      releaseYear: '2023',
      productionCompany: 'Apex Entertainment',
      director: 'Michael Torres',
      projectImage: 'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'David Kim',
      reviewerRole: 'Sound Mixer',
      reviewerImage: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 2,
      workingExperience: 'tolerating',
      title: 'Concerning Production Practices and Crew Treatment',
      content: 'Unfortunately, "The Last Stand" exemplified many problems in our industry. 16-hour days became the norm, meal penalties were ignored, and safety protocols were frequently bypassed for schedule. The sound department\'s concerns about location audio were dismissed repeatedly, leading to expensive post-production fixes. This felt like talent and expertise were being tolerated rather than celebrated. The industry needs to do better.',
      shootDuration: '65 days',
      location: 'New Mexico',
      budget: '$15M',
      date: '2 weeks ago',
      likes: 134,
      replies: 45,
      verified: true,
      celebrating: false,
      tags: ['Safety Concerns', 'Long Hours', 'Ignored Expertise', 'Poor Communication', 'Unsustainable Practices']
    },
    {
      id: 4,
      type: 'commercials',
      projectTitle: 'Nike "Just Do It" Campaign',
      projectType: 'Commercial Series',
      releaseYear: '2024',
      productionCompany: 'Creative Collective',
      director: 'Alex Johnson',
      projectImage: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'Lisa Martinez',
      reviewerRole: 'Gaffer',
      reviewerImage: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      workingExperience: 'celebrating',
      title: 'Efficient Production with Creative Excellence',
      content: 'This Nike campaign was a masterclass in commercial production. Alex Johnson and the Creative Collective team ran a tight ship while maintaining a collaborative atmosphere. Each 12-hour day was well-planned, equipment needs were anticipated, and the lighting department\'s creative input was not only welcomed but actively sought. The client was respectful of crew expertise, and the final spots reflect the quality that comes from celebrating everyone\'s contribution.',
      shootDuration: '8 days',
      location: 'Los Angeles, CA',
      budget: '$3M',
      date: '3 weeks ago',
      likes: 78,
      replies: 12,
      verified: true,
      celebrating: true,
      tags: ['Efficient Planning', 'Creative Input Valued', 'Client Respect', 'Professional Excellence', 'Team Collaboration']
    },
    {
      id: 5,
      type: 'documentaries',
      projectTitle: 'Voices of Change',
      projectType: 'Feature Documentary',
      releaseYear: '2024',
      productionCompany: 'Independent',
      director: 'Maria Santos',
      projectImage: 'https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'James Wilson',
      reviewerRole: 'Editor',
      reviewerImage: 'https://images.pexels.com/photos/3807742/pexels-photo-3807742.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4,
      workingExperience: 'celebrating',
      title: 'Meaningful Project with Respectful Collaboration',
      content: 'Working on "Voices of Change" reminded me why I love documentary filmmaking. Maria Santos created a post-production environment where the story could evolve organically. Despite budget constraints, she ensured fair compensation and reasonable deadlines. The 8-month edit process was intensive but rewarding, with regular feedback sessions that felt like genuine collaboration rather than micromanagement.',
      shootDuration: '18 months (production)',
      location: 'Multiple locations',
      budget: '$500K',
      date: '1 month ago',
      likes: 56,
      replies: 19,
      verified: true,
      celebrating: true,
      tags: ['Meaningful Content', 'Fair Compensation', 'Organic Process', 'Genuine Collaboration', 'Reasonable Deadlines']
    },
    {
      id: 6,
      type: 'music-videos',
      projectTitle: 'Taylor Swift - "Midnight Rain"',
      projectType: 'Music Video',
      releaseYear: '2024',
      productionCompany: 'Pulse Productions',
      director: 'Chris Anderson',
      projectImage: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
      reviewer: 'Sophie Chen',
      reviewerRole: 'Costume Designer',
      reviewerImage: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 3,
      workingExperience: 'tolerating',
      title: 'High-Pressure Environment with Mixed Results',
      content: 'While the final music video turned out beautifully, the production process was unnecessarily stressful. Last-minute creative changes meant 20-hour days for the costume department with no additional compensation. The artist was professional, but the production company\'s poor planning created a chaotic environment where crew expertise was more tolerated than celebrated.',
      shootDuration: '3 days',
      location: 'Nashville, TN',
      budget: '$800K',
      date: '6 weeks ago',
      likes: 43,
      replies: 28,
      verified: true,
      celebrating: false,
      tags: ['Poor Planning', 'Last-Minute Changes', 'Long Hours', 'No Additional Compensation', 'Chaotic Environment']
    }
  ];

  const celebratingStats = {
    celebrating: reviews.filter(r => r.celebrating).length,
    tolerating: reviews.filter(r => !r.celebrating).length,
    total: reviews.length
  };

  const celebratingPercentage = Math.round((celebratingStats.celebrating / celebratingStats.total) * 100);

  const filteredReviews = reviews.filter(review => {
    const matchesTab = activeTab === 'all' || review.type === activeTab;
    const matchesSearch = review.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.reviewerRole.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = selectedRating === 'all' || 
                         (selectedRating === 'celebrating' && review.celebrating) ||
                         (selectedRating === 'tolerating' && !review.celebrating) ||
                         (selectedRating === '5' && review.rating === 5) ||
                         (selectedRating === '4' && review.rating === 4) ||
                         (selectedRating === '3' && review.rating === 3) ||
                         (selectedRating === '2' && review.rating === 2) ||
                         (selectedRating === '1' && review.rating === 1);
    
    return matchesTab && matchesSearch && matchesRating;
  });

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ));
  };

  const getProjectTypeIcon = (type: string) => {
    switch (type) {
      case 'films': return Film;
      case 'tv-shows': return Users;
      case 'commercials': return Zap;
      case 'music-videos': return Mic;
      case 'documentaries': return Camera;
      default: return Film;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Star className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">Project Reviews</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Are We
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Celebrating
              </span>
              <span className="text-5xl md:text-7xl text-indigo-200 font-black">or Tolerating?</span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Share honest experiences about working on released projects in the entertainment industry. 
              Help build transparency around production practices where talent is celebrated, not just tolerated.
            </p>

            {/* Celebrating vs Tolerating Stats */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto mb-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <ThumbsUp className="h-6 w-6 text-green-400" />
                    <span className="text-2xl font-bold text-green-400">{celebratingPercentage}%</span>
                  </div>
                  <div className="text-green-100 font-medium">Celebrating</div>
                  <div className="text-sm text-green-200">{celebratingStats.celebrating} project reviews</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <ThumbsDown className="h-6 w-6 text-red-400" />
                    <span className="text-2xl font-bold text-red-400">{100 - celebratingPercentage}%</span>
                  </div>
                  <div className="text-red-100 font-medium text-xl">Tolerating</div>
                  <div className="text-sm text-red-200">{celebratingStats.tolerating} project reviews</div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowWriteReview(true)}
              className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto"
            >
              <Star className="h-4 w-4" />
              <span>Review a Project</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search projects, crew roles, or experiences..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <select 
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Experiences</option>
              <option value="celebrating">Celebrating</option>
              <option value="tolerating">Tolerating</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8 border-b border-gray-200 mt-6 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = getProjectTypeIcon(tab.id);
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

        {/* Reviews List */}
        <div className="space-y-6">
          {filteredReviews.map((review) => {
            const TypeIcon = getProjectTypeIcon(review.type);
            return (
              <div key={review.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={review.projectImage} 
                      alt={review.projectTitle}
                      className="w-20 h-20 rounded-xl object-cover shadow-md"
                    />
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-xl font-bold text-gray-900">{review.projectTitle}</h3>
                        <TypeIcon className="h-5 w-5 text-gray-500" />
                      </div>
                      <p className="text-gray-600 font-medium">{review.projectType} • {review.releaseYear}</p>
                      <p className="text-sm text-purple-600">Directed by {review.director}</p>
                      <p className="text-sm text-gray-500">{review.productionCompany}</p>
                      
                      {/* Project Details */}
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{review.shootDuration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{review.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Briefcase className="h-3 w-3" />
                          <span>{review.budget}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                      review.celebrating 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {review.celebrating ? (
                        <>
                          <ThumbsUp className="h-3 w-3" />
                          <span>Celebrating</span>
                        </>
                      ) : (
                        <>
                          <ThumbsDown className="h-3 w-3" />
                          <span>Tolerating</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{review.title}</h4>
                  <p className="text-gray-700 leading-relaxed">{review.content}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {review.tags.map((tag, index) => (
                    <span key={index} className={`px-3 py-1 rounded-full text-sm font-medium ${
                      review.celebrating 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Reviewer Info */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={review.reviewerImage} 
                      alt={review.reviewer}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{review.reviewer}</div>
                      <div className="text-sm text-gray-600">{review.reviewerRole}</div>
                    </div>
                    <CheckCircle className="h-4 w-4 text-blue-500" title="Verified crew member" />
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-purple-600 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{review.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-purple-600 transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm">{review.replies}</span>
                    </button>
                    <button className="text-gray-600 hover:text-red-600 transition-colors">
                      <Flag className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
            Load More Project Reviews
          </button>
        </div>
      </div>

      {/* Write Review Modal */}
      {showWriteReview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Review a Project Experience</h3>
                <button 
                  onClick={() => setShowWriteReview(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Type
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option>Select project type...</option>
                    <option>Feature Film</option>
                    <option>TV Show/Series</option>
                    <option>Commercial</option>
                    <option>Music Video</option>
                    <option>Documentary</option>
                    <option>Short Film</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Title
                    </label>
                    <input
                      type="text"
                      placeholder="Enter project name..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Role
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Cinematographer, Sound Mixer..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Overall Working Experience
                  </label>
                  <div className="flex space-x-4">
                    <button className="flex-1 flex items-center justify-center space-x-2 p-4 border-2 border-green-200 rounded-xl hover:border-green-400 hover:bg-green-50 transition-colors">
                      <ThumbsUp className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-700">Celebrating</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center space-x-2 p-4 border-2 border-red-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition-colors">
                      <ThumbsDown className="h-5 w-5 text-red-600" />
                      <span className="font-medium text-red-700">Tolerating</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Overall Rating
                  </label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} className="text-gray-300 hover:text-yellow-400 transition-colors">
                        <Star className="h-8 w-8" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Review Title
                  </label>
                  <input
                    type="text"
                    placeholder="Summarize your working experience..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Detailed Experience
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Share details about working conditions, crew treatment, creative collaboration, and whether your expertise was celebrated or just tolerated..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shoot Duration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 30 days"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Atlanta, GA"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Release Year
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 2024"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setShowWriteReview(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:shadow-lg transition-all duration-200">
                    Submit Project Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}