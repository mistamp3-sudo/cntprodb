import React, { useState, useEffect } from 'react';
import { MapPin, Star, Calendar, Award, Users, Eye, Heart, MessageCircle, Camera, Edit3, Settings, Share2, Film, Play, Loader, Briefcase, Crown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../hooks/useProfile';

interface ProfilePageProps {
  onNavigate?: (view: string) => void;
}

export default function ProfilePage({ onNavigate }: ProfilePageProps = {}) {
  const { user } = useAuth();
  const { profile, portfolio, experiences, achievements, loading } = useProfile();
  const [activeTab, setActiveTab] = useState('portfolio');

  const tabs = [
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'reviews', label: 'Reviews' }
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const totalProjects = portfolio.length;
  const totalAwards = achievements.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <Film className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Profile Found</h2>
          <p className="text-gray-600 mb-6">Complete your profile to get started.</p>
          {onNavigate && (
            <button
              onClick={() => onNavigate('setup')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Setup Profile
            </button>
          )}
        </div>
      </div>
    );
  }

  const isOwnProfile = user?.id === profile.id;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Photo */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        {profile.cover_image_url && (
          <img
            src={profile.cover_image_url}
            alt="Cover"
            className="w-full h-full object-cover mix-blend-overlay"
          />
        )}
        {isOwnProfile && onNavigate && (
          <div className="absolute top-4 right-4">
            <button
              onClick={() => onNavigate('setup')}
              className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
            >
              <Camera className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <div className="relative -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-6">
            {/* Profile Image */}
            <div className="relative">
              {profile.profile_image_url ? (
                <img
                  src={profile.profile_image_url}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 border-4 border-white shadow-lg flex items-center justify-center">
                  <User className="h-16 w-16 text-white" />
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-2">
                <Star className="h-4 w-4 text-white fill-current" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center space-x-3">
                    <h1 className="text-3xl font-bold text-gray-900">
                      {profile.full_name || 'Unnamed User'}
                    </h1>
                    {profile.is_founder && (
                      <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                        <Crown className="h-4 w-4" />
                        <span>Founder #{profile.founder_number}</span>
                      </div>
                    )}
                  </div>
                  {profile.profession && (
                    <p className="text-xl text-blue-600 font-semibold mt-1">
                      {profile.profession}
                    </p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-gray-600">
                    {profile.location && (
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {profile.location}
                      </div>
                    )}
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Joined {formatDate(profile.joined_date)}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-3 mt-4 sm:mt-0">
                  {isOwnProfile ? (
                    <>
                      {onNavigate && (
                        <button
                          onClick={() => onNavigate('setup')}
                          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                        >
                          <Edit3 className="h-4 w-4" />
                          <span>Edit Profile</span>
                        </button>
                      )}
                      <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <Settings className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Connect</span>
                      </button>
                      <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <MessageCircle className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Bio */}
              {profile.bio && (
                <p className="text-gray-600 mt-4 leading-relaxed">
                  {profile.bio}
                </p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6 p-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {formatNumber(profile.total_views)}
                  </div>
                  <div className="text-sm text-gray-600">Total Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {formatNumber(profile.followers_count)}
                  </div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{totalProjects}</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{totalAwards}</div>
                  <div className="text-sm text-gray-600">Awards</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
              <div>
                {portfolio.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolio.map((item) => (
                      <div key={item.id} className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-2xl bg-gray-100 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                          <div className="relative h-48 overflow-hidden">
                            {item.thumbnail_url ? (
                              <img
                                src={item.thumbnail_url}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                                <Film className="h-12 w-12 text-white" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                            {/* Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors">
                                <Play className="h-6 w-6 text-white fill-current" />
                              </button>
                            </div>

                            {/* Duration */}
                            {item.duration && (
                              <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                                {item.duration}
                              </div>
                            )}

                            {/* Type */}
                            {item.type && (
                              <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                {item.type}
                              </div>
                            )}
                          </div>

                          <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>

                            {/* Stats */}
                            <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Eye className="h-4 w-4" />
                                  <span>{formatNumber(item.views)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Heart className="h-4 w-4" />
                                  <span>{formatNumber(item.likes)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MessageCircle className="h-4 w-4" />
                                  <span>{item.comments_count}</span>
                                </div>
                              </div>
                            </div>

                            {/* Awards */}
                            {item.awards && item.awards.length > 0 && (
                              <div className="space-y-1">
                                {item.awards.slice(0, 2).map((award, index) => (
                                  <div key={index} className="flex items-center text-xs text-yellow-600">
                                    <Award className="h-3 w-3 mr-1" />
                                    <span className="truncate">{award}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Film className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No Portfolio Items</h3>
                    <p className="text-gray-600">
                      {isOwnProfile ? 'Add your first portfolio item to showcase your work.' : 'This user has not added any portfolio items yet.'}
                    </p>
                    {isOwnProfile && onNavigate && (
                      <button
                        onClick={() => onNavigate('setup')}
                        className="mt-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
                      >
                        Add Portfolio Item
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === 'experience' && (
              <div>
                {experiences.length > 0 ? (
                  <div className="space-y-6">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{exp.role}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-blue-600 font-medium">{exp.project}</span>
                              {exp.type && (
                                <>
                                  <span className="text-gray-400">•</span>
                                  <span className="text-gray-600">{exp.type}</span>
                                </>
                              )}
                            </div>
                            {exp.description && (
                              <p className="text-gray-600 mt-2">{exp.description}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-medium text-gray-900">{exp.year}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No Experience Listed</h3>
                    <p className="text-gray-600">
                      {isOwnProfile ? 'Add your work experience to build your profile.' : 'This user has not added any experience yet.'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Achievements Tab */}
            {activeTab === 'achievements' && (
              <div>
                {achievements.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start space-x-4">
                          <div className="bg-yellow-100 p-3 rounded-full">
                            <Award className="h-6 w-6 text-yellow-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{achievement.title}</h3>
                            {achievement.category && (
                              <p className="text-blue-600 font-medium mt-1">{achievement.category}</p>
                            )}
                            <p className="text-gray-600 text-sm mt-1">{achievement.year}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No Achievements</h3>
                    <p className="text-gray-600">
                      {isOwnProfile ? 'Add your achievements and awards to stand out.' : 'This user has not added any achievements yet.'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Reviews Coming Soon</h3>
                  <p className="text-gray-600">
                    Professional reviews and testimonials will be displayed here once the feature is implemented.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
