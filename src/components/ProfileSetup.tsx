import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../hooks/useProfile';
import { User, Briefcase, MapPin, FileText, Camera, X, Plus, Award, Calendar } from 'lucide-react';

interface ProfileSetupProps {
  onComplete?: () => void;
}

export default function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const { user } = useAuth();
  const { profile, updateProfile, addPortfolioItem, addExperience, addAchievement } = useProfile();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    full_name: profile?.full_name || '',
    profession: profile?.profession || '',
    location: profile?.location || '',
    bio: profile?.bio || '',
    profile_image_url: profile?.profile_image_url || '',
    cover_image_url: profile?.cover_image_url || '',
  });

  const [portfolioItem, setPortfolioItem] = useState({
    title: '',
    type: '',
    thumbnail_url: '',
    video_url: '',
    description: '',
    duration: '',
    awards: [''],
  });

  const [experience, setExperience] = useState({
    role: '',
    project: '',
    year: '',
    type: '',
    description: '',
  });

  const [achievement, setAchievement] = useState({
    title: '',
    year: '',
    category: '',
  });

  const handleProfileUpdate = async () => {
    setLoading(true);
    await updateProfile(profileData);
    setLoading(false);
    setStep(2);
  };

  const handleAddPortfolio = async () => {
    setLoading(true);
    const awards = portfolioItem.awards.filter(a => a.trim() !== '');
    await addPortfolioItem({
      title: portfolioItem.title,
      type: portfolioItem.type,
      thumbnail_url: portfolioItem.thumbnail_url,
      video_url: portfolioItem.video_url,
      description: portfolioItem.description,
      duration: portfolioItem.duration,
      views: 0,
      likes: 0,
      comments_count: 0,
    }, awards);
    setLoading(false);
    setStep(3);
  };

  const handleAddExperience = async () => {
    setLoading(true);
    await addExperience(experience);
    setLoading(false);
    setStep(4);
  };

  const handleAddAchievement = async () => {
    setLoading(true);
    await addAchievement(achievement);
    setLoading(false);
    if (onComplete) {
      onComplete();
    }
  };

  const addAwardField = () => {
    setPortfolioItem({
      ...portfolioItem,
      awards: [...portfolioItem.awards, ''],
    });
  };

  const removeAwardField = (index: number) => {
    setPortfolioItem({
      ...portfolioItem,
      awards: portfolioItem.awards.filter((_, i) => i !== index),
    });
  };

  const updateAward = (index: number, value: string) => {
    const newAwards = [...portfolioItem.awards];
    newAwards[index] = value;
    setPortfolioItem({
      ...portfolioItem,
      awards: newAwards,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8">
            <h1 className="text-3xl font-bold text-white mb-2">Complete Your Profile</h1>
            <p className="text-blue-100">Step {step} of 4</p>
            <div className="mt-4 flex space-x-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 flex-1 rounded-full transition-all ${
                    s <= step ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Basic Information</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="inline h-4 w-4 mr-1" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileData.full_name}
                    onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Briefcase className="inline h-4 w-4 mr-1" />
                    Profession
                  </label>
                  <input
                    type="text"
                    value={profileData.profession}
                    onChange={(e) => setProfileData({ ...profileData, profession: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Film Director, Cinematographer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="City, State/Country"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FileText className="inline h-4 w-4 mr-1" />
                    Bio
                  </label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Tell us about yourself, your experience, and what you're passionate about..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Camera className="inline h-4 w-4 mr-1" />
                    Profile Image URL
                  </label>
                  <input
                    type="url"
                    value={profileData.profile_image_url}
                    onChange={(e) => setProfileData({ ...profileData, profile_image_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/your-photo.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Camera className="inline h-4 w-4 mr-1" />
                    Cover Image URL
                  </label>
                  <input
                    type="url"
                    value={profileData.cover_image_url}
                    onChange={(e) => setProfileData({ ...profileData, cover_image_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/cover.jpg"
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleProfileUpdate}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {loading ? 'Saving...' : 'Continue'}
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Portfolio Item (Optional)</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={portfolioItem.title}
                    onChange={(e) => setPortfolioItem({ ...portfolioItem, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Project title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <input
                    type="text"
                    value={portfolioItem.type}
                    onChange={(e) => setPortfolioItem({ ...portfolioItem, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Short Film, Documentary, Commercial"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Thumbnail URL</label>
                  <input
                    type="url"
                    value={portfolioItem.thumbnail_url}
                    onChange={(e) => setPortfolioItem({ ...portfolioItem, thumbnail_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/thumbnail.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <input
                    type="text"
                    value={portfolioItem.duration}
                    onChange={(e) => setPortfolioItem({ ...portfolioItem, duration: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 12m, 45m, 2h"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={portfolioItem.description}
                    onChange={(e) => setPortfolioItem({ ...portfolioItem, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Brief description of the project"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Awards (Optional)</label>
                    <button
                      onClick={addAwardField}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Award
                    </button>
                  </div>
                  {portfolioItem.awards.map((award, index) => (
                    <div key={index} className="flex space-x-2 mb-2">
                      <input
                        type="text"
                        value={award}
                        onChange={(e) => updateAward(index, e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Award name"
                      />
                      {portfolioItem.awards.length > 1 && (
                        <button
                          onClick={() => removeAwardField(index)}
                          className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Skip
                  </button>
                  <button
                    onClick={handleAddPortfolio}
                    disabled={loading || !portfolioItem.title}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {loading ? 'Adding...' : 'Add & Continue'}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Experience (Optional)</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                  <input
                    type="text"
                    value={experience.role}
                    onChange={(e) => setExperience({ ...experience, role: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Director of Photography"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                  <input
                    type="text"
                    value={experience.project}
                    onChange={(e) => setExperience({ ...experience, project: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Project name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                  <input
                    type="text"
                    value={experience.year}
                    onChange={(e) => setExperience({ ...experience, year: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <input
                    type="text"
                    value={experience.type}
                    onChange={(e) => setExperience({ ...experience, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Feature Film, TV Series"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={experience.description}
                    onChange={(e) => setExperience({ ...experience, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Brief description of your role and responsibilities"
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(4)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Skip
                  </button>
                  <button
                    onClick={handleAddExperience}
                    disabled={loading || !experience.role || !experience.project}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {loading ? 'Adding...' : 'Add & Continue'}
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Achievement (Optional)</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Award className="inline h-4 w-4 mr-1" />
                    Title
                  </label>
                  <input
                    type="text"
                    value={achievement.title}
                    onChange={(e) => setAchievement({ ...achievement, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Sundance Film Festival Winner"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Year
                  </label>
                  <input
                    type="text"
                    value={achievement.year}
                    onChange={(e) => setAchievement({ ...achievement, year: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <input
                    type="text"
                    value={achievement.category}
                    onChange={(e) => setAchievement({ ...achievement, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Best Short Film, Outstanding Cinematography"
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={onComplete}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Skip & Finish
                  </button>
                  <button
                    onClick={handleAddAchievement}
                    disabled={loading || !achievement.title}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {loading ? 'Adding...' : 'Add & Finish'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
