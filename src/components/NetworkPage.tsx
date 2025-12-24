import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, Users, Calendar, Briefcase, Award, MessageCircle, UserPlus, Filter, PlusCircle, Crown } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Profile {
  id: string;
  full_name: string;
  role: string;
  location: string;
  bio: string;
  skills: string[];
  experience: string;
  availability: string;
  image_url: string;
  verified: boolean;
  connections: number;
  projects: number;
  awards: number;
  is_founder?: boolean;
  founder_number?: number;
}

interface NetworkPageProps {
  onViewChange?: (view: string) => void;
}

export default function NetworkPage({ onViewChange }: NetworkPageProps = {}) {
  const [activeTab, setActiveTab] = useState('people');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateProfile, setShowCreateProfile] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    full_name: '',
    role: '',
    location: '',
    bio: '',
    skills: '',
    experience: '0-2 years',
    availability: 'Available Now',
    image_url: ''
  });

  const professionals = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Film Director",
      location: "Los Angeles, CA",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: true,
      connections: 1234,
      projects: 28,
      awards: 15,
      bio: "Award-winning director specializing in narrative storytelling and visual poetry. Available for feature film and commercial projects.",
      skills: ["Direction", "Screenwriting", "Visual Storytelling"],
      experience: "10+ years",
      availability: "Available"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Cinematographer",
      location: "New York, NY",
      image: "https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: true,
      connections: 856,
      projects: 45,
      awards: 8,
      bio: "Emmy-nominated cinematographer with expertise in both digital and film formats. Passionate about innovative visual techniques.",
      skills: ["Cinematography", "Color Grading", "Lighting Design"],
      experience: "8+ years",
      availability: "Booking 2024"
    },
    {
      id: 3,
      name: "Emma Thompson",
      role: "Producer",
      location: "London, UK",
      image: "https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: true,
      connections: 2143,
      projects: 67,
      awards: 22,
      bio: "Executive producer with 15 years of experience in independent and studio productions. Expert in project financing and development.",
      skills: ["Project Management", "Financing", "Development"],
      experience: "15+ years",
      availability: "Available"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Sound Designer",
      location: "Toronto, CA",
      image: "https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: false,
      connections: 432,
      projects: 34,
      awards: 5,
      bio: "Creative sound designer and audio engineer specializing in immersive audio experiences for film and interactive media.",
      skills: ["Sound Design", "Audio Engineering", "Post-Production"],
      experience: "6+ years",
      availability: "Available"
    },
    {
      id: 5,
      name: "Lisa Martinez",
      role: "Casting Director",
      location: "Atlanta, GA",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: true,
      connections: 3456,
      projects: 89,
      awards: 12,
      bio: "Veteran casting director with a keen eye for emerging talent. Specializes in both union and non-union casting for all formats.",
      skills: ["Casting", "Talent Scouting", "Negotiation"],
      experience: "12+ years",
      availability: "Booking 2024"
    },
    {
      id: 6,
      name: "Alex Johnson",
      role: "Production Designer",
      location: "Vancouver, CA",
      image: "https://images.pexels.com/photos/3807742/pexels-photo-3807742.jpeg?auto=compress&cs=tinysrgb&w=400",
      verified: true,
      connections: 678,
      projects: 23,
      awards: 7,
      bio: "Innovative production designer creating immersive worlds for film and television. Expert in both practical and digital environments.",
      skills: ["Production Design", "Art Direction", "Concept Art"],
      experience: "9+ years",
      availability: "Available"
    }
  ];

  const jobs = [
    {
      id: 1,
      title: "Cinematographer for Feature Film",
      company: "Indie Productions LLC",
      location: "Los Angeles, CA",
      type: "Contract",
      duration: "3 months",
      budget: "$25K - $35K",
      posted: "2 days ago",
      description: "Seeking experienced cinematographer for independent feature film. Must have own equipment and reel showcasing narrative work.",
      requirements: ["5+ years experience", "Own camera equipment", "Union preferred"],
      applicants: 23
    },
    {
      id: 2,
      title: "Sound Designer - Horror Film",
      company: "Nightmare Studios",
      location: "Toronto, CA",
      type: "Freelance",
      duration: "6 weeks",
      budget: "$15K - $20K",
      posted: "1 week ago",
      description: "Creative sound designer needed for atmospheric horror film. Experience with surround sound and innovative audio techniques required.",
      requirements: ["Horror genre experience", "Pro Tools proficiency", "Creative portfolio"],
      applicants: 31
    },
    {
      id: 3,
      title: "Assistant Director - TV Series",
      company: "Premium Network",
      location: "Atlanta, GA",
      type: "Full-time",
      duration: "8 months",
      budget: "$45K - $55K",
      posted: "3 days ago",
      description: "1st Assistant Director for high-budget drama series. Union position with excellent benefits and growth opportunity.",
      requirements: ["DGA membership", "TV experience", "Strong leadership skills"],
      applicants: 45
    },
    {
      id: 4,
      title: "VFX Supervisor - Sci-Fi Project",
      company: "Digital Worlds Inc",
      location: "Remote",
      type: "Contract",
      duration: "4 months",
      budget: "$40K - $50K",
      posted: "5 days ago",
      description: "VFX Supervisor for ambitious sci-fi project with extensive digital environments. Remote work available.",
      requirements: ["VFX supervision experience", "Houdini/Maya expertise", "Sci-fi portfolio"],
      applicants: 17
    }
  ];

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const { data, error } = await supabase
        .from('network_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProfiles(data || []);
    } catch (error) {
      console.error('Error loading profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProfile = async () => {
    if (!formData.full_name || !formData.role || !formData.location) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const skillsArray = formData.skills
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const { error } = await supabase
        .from('network_profiles')
        .insert([{
          full_name: formData.full_name,
          role: formData.role,
          location: formData.location,
          bio: formData.bio,
          skills: skillsArray,
          experience: formData.experience,
          availability: formData.availability,
          image_url: formData.image_url || 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400'
        }]);

      if (error) throw error;

      setFormData({
        full_name: '',
        role: '',
        location: '',
        bio: '',
        skills: '',
        experience: '0-2 years',
        availability: 'Available Now',
        image_url: ''
      });

      setShowCreateProfile(false);
      loadProfiles();
    } catch (error) {
      console.error('Error creating profile:', error);
      alert('Failed to create profile. Please try again.');
    }
  };

  const allProfiles = [...profiles, ...professionals];

  const tabs = [
    { id: 'people', label: 'People', count: allProfiles.length },
    { id: 'jobs', label: 'Jobs', count: jobs.length },
    { id: 'projects', label: 'Projects', count: 156 },
    { id: 'events', label: 'Events', count: 42 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Create Profile Modal */}
      {showCreateProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Create Your Profile</h2>
              <button
                onClick={() => setShowCreateProfile(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Professional Role</label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Film Director, Cinematographer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="City, State/Country"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Tell us about yourself, your experience, and what you're looking for..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Skills (comma separated)</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Direction, Screenwriting, Visual Storytelling"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option>0-2 years</option>
                  <option>3-5 years</option>
                  <option>6-10 years</option>
                  <option>10+ years</option>
                  <option>15+ years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                <select
                  value={formData.availability}
                  onChange={(e) => setFormData({...formData, availability: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option>Available Now</option>
                  <option>Available in 1 month</option>
                  <option>Available in 3 months</option>
                  <option>Booking 2024</option>
                  <option>Not Available</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image URL</label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="https://example.com/your-photo.jpg"
                />
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => setShowCreateProfile(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateProfile}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200"
                >
                  Create Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Network</h1>
          
          {/* Search */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search professionals, jobs, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => onViewChange?.('create')}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
            >
              <PlusCircle className="h-5 w-5" />
              <span>Create Profile</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filter</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'people' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                <p className="text-gray-600 mt-4">Loading profiles...</p>
              </div>
            ) : (
              allProfiles.map((person) => (
              <div key={person.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={person.image_url || person.image}
                        alt={person.full_name || person.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      {person.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                          <Star className="h-3 w-3 text-white fill-current" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900">{person.full_name || person.name}</h3>
                        {person.is_founder && (
                          <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                            <Crown className="h-3 w-3" />
                            <span>#{person.founder_number}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-purple-600 font-medium">{person.role}</p>
                      <div className="flex items-center text-gray-500 text-sm mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {person.location}
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    person.availability === 'Available' || person.availability === 'Available Now'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {person.availability}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{person.bio}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {person.skills.slice(0, 3).map((skill, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="h-4 w-4 text-gray-600 mr-1" />
                      <span className="font-semibold text-gray-900">{person.connections}</span>
                    </div>
                    <div className="text-xs text-gray-500">Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Briefcase className="h-4 w-4 text-gray-600 mr-1" />
                      <span className="font-semibold text-gray-900">{person.projects}</span>
                    </div>
                    <div className="text-xs text-gray-500">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Award className="h-4 w-4 text-gray-600 mr-1" />
                      <span className="font-semibold text-gray-900">{person.awards}</span>
                    </div>
                    <div className="text-xs text-gray-500">Awards</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2">
                    <UserPlus className="h-4 w-4" />
                    <span>Connect</span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )))}
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                        <div className="flex items-center space-x-4 text-gray-600 text-sm">
                          <span className="font-medium">{job.company}</span>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {job.duration}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-purple-600">{job.budget}</div>
                        <div className="text-sm text-gray-500">{job.posted}</div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{job.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                        {job.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          job.type === 'Full-time' ? 'bg-green-100 text-green-800' :
                          job.type === 'Contract' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {job.type}
                        </span>
                        <span className="text-gray-500 text-sm">{job.applicants} applicants</span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-6 py-2 border border-purple-600 text-purple-600 rounded-lg font-medium hover:bg-purple-50 transition-colors">
                          Save
                        </button>
                        <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'projects' || activeTab === 'events') && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <div className="mb-4">
                {activeTab === 'projects' ? <Briefcase className="h-12 w-12 text-purple-600 mx-auto" /> : <Calendar className="h-12 w-12 text-purple-600 mx-auto" />}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {activeTab === 'projects' ? 'Projects Coming Soon' : 'Events Coming Soon'}
              </h3>
              <p className="text-gray-600">
                We're working on bringing you the best {activeTab} from the entertainment industry.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}