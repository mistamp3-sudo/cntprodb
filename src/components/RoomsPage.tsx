import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Users, Plus, Search, Filter, Crown, Star, Clock, Globe, Lock, Settings, UserPlus, Hand, Volume2, VolumeX, MoreHorizontal, Share2, Heart, MessageCircle, Calendar, Award, Film, Tv, Camera, Music, Palette, Zap, Coffee, Briefcase, BookOpen, Headphones, Radio } from 'lucide-react';

interface Room {
  id: string;
  title: string;
  description: string;
  topic: string;
  hostName: string;
  hostImage: string;
  hostVerified: boolean;
  participantCount: number;
  maxParticipants: number;
  isLive: boolean;
  isPrivate: boolean;
  startTime: string;
  duration: string;
  tags: string[];
  speakers: Speaker[];
  audience: Participant[];
  category: string;
  featured: boolean;
  trending: boolean;
  language: string;
  recordingEnabled: boolean;
}

interface Speaker {
  id: string;
  name: string;
  image: string;
  role: string;
  isMuted: boolean;
  isHost: boolean;
  isModerator: boolean;
  verified: boolean;
  handRaised?: boolean;
}

interface Participant {
  id: string;
  name: string;
  image: string;
  role: string;
  verified: boolean;
  handRaised: boolean;
  joinedAt: string;
}

export default function RoomsPage() {
  const [activeTab, setActiveTab] = useState('live');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [joinedRoom, setJoinedRoom] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [handRaised, setHandRaised] = useState(false);

  const categories = [
    { id: 'all', label: 'All Rooms', icon: Globe },
    { id: 'film', label: 'Film & Cinema', icon: Film },
    { id: 'television', label: 'Television', icon: Tv },
    { id: 'music', label: 'Music & Audio', icon: Music },
    { id: 'photography', label: 'Photography', icon: Camera },
    { id: 'design', label: 'Design & VFX', icon: Palette },
    { id: 'business', label: 'Industry Business', icon: Briefcase },
    { id: 'education', label: 'Learning & Tips', icon: BookOpen },
    { id: 'networking', label: 'Networking', icon: Coffee },
    { id: 'tech', label: 'Technology', icon: Zap }
  ];

  const tabs = [
    { id: 'live', label: 'Live Now', count: 24 },
    { id: 'upcoming', label: 'Upcoming', count: 18 },
    { id: 'featured', label: 'Featured', count: 8 },
    { id: 'following', label: 'Following', count: 12 }
  ];

  const rooms: Room[] = [
    {
      id: '1',
      title: 'Breaking Into Hollywood: A Director\'s Journey',
      description: 'Join award-winning directors as they share their paths from film school to major studio projects. Get insider tips on networking, pitching, and building your directing career.',
      topic: 'Career Development',
      hostName: 'Sarah Chen',
      hostImage: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
      hostVerified: true,
      participantCount: 247,
      maxParticipants: 500,
      isLive: true,
      isPrivate: false,
      startTime: '2:30 PM',
      duration: '1h 15m',
      tags: ['Directing', 'Career', 'Hollywood', 'Networking'],
      category: 'film',
      featured: true,
      trending: true,
      language: 'English',
      recordingEnabled: true,
      speakers: [
        {
          id: '1',
          name: 'Sarah Chen',
          image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Film Director',
          isMuted: false,
          isHost: true,
          isModerator: false,
          verified: true
        },
        {
          id: '2',
          name: 'Marcus Rodriguez',
          image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Studio Executive',
          isMuted: false,
          isHost: false,
          isModerator: true,
          verified: true
        },
        {
          id: '3',
          name: 'Emma Thompson',
          image: 'https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Independent Filmmaker',
          isMuted: false,
          isHost: false,
          isModerator: false,
          verified: false
        }
      ],
      audience: [
        {
          id: '4',
          name: 'David Kim',
          image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Film Student',
          verified: false,
          handRaised: true,
          joinedAt: '2:45 PM'
        }
      ]
    },
    {
      id: '2',
      title: 'Cinematography Masterclass: Lighting Techniques',
      description: 'Professional cinematographers demonstrate advanced lighting setups and share techniques used in major productions. Interactive Q&A session included.',
      topic: 'Technical Skills',
      hostName: 'Alex Johnson',
      hostImage: 'https://images.pexels.com/photos/3807742/pexels-photo-3807742.jpeg?auto=compress&cs=tinysrgb&w=400',
      hostVerified: true,
      participantCount: 156,
      maxParticipants: 300,
      isLive: true,
      isPrivate: false,
      startTime: '3:00 PM',
      duration: '45m',
      tags: ['Cinematography', 'Lighting', 'Technical', 'Masterclass'],
      category: 'film',
      featured: false,
      trending: true,
      language: 'English',
      recordingEnabled: true,
      speakers: [
        {
          id: '5',
          name: 'Alex Johnson',
          image: 'https://images.pexels.com/photos/3807742/pexels-photo-3807742.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Cinematographer',
          isMuted: false,
          isHost: true,
          isModerator: false,
          verified: true
        }
      ],
      audience: []
    },
    {
      id: '3',
      title: 'Streaming Wars: The Future of Content Distribution',
      description: 'Industry executives discuss the evolving landscape of streaming platforms and what it means for content creators and distributors.',
      topic: 'Industry Trends',
      hostName: 'Lisa Martinez',
      hostImage: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
      hostVerified: true,
      participantCount: 89,
      maxParticipants: 200,
      isLive: true,
      isPrivate: false,
      startTime: '4:15 PM',
      duration: '1h 30m',
      tags: ['Streaming', 'Business', 'Distribution', 'Future'],
      category: 'business',
      featured: true,
      trending: false,
      language: 'English',
      recordingEnabled: false,
      speakers: [
        {
          id: '6',
          name: 'Lisa Martinez',
          image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
          role: 'Streaming Executive',
          isMuted: false,
          isHost: true,
          isModerator: false,
          verified: true
        }
      ],
      audience: []
    },
    {
      id: '4',
      title: 'Sound Design for Horror Films',
      description: 'Award-winning sound designers reveal the secrets behind creating spine-chilling audio experiences that make audiences jump.',
      topic: 'Audio Production',
      hostName: 'James Wilson',
      hostImage: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
      hostVerified: false,
      participantCount: 67,
      maxParticipants: 150,
      isLive: false,
      isPrivate: false,
      startTime: '6:00 PM',
      duration: '1h',
      tags: ['Sound Design', 'Horror', 'Audio', 'Post-Production'],
      category: 'music',
      featured: false,
      trending: false,
      language: 'English',
      recordingEnabled: true,
      speakers: [],
      audience: []
    },
    {
      id: '5',
      title: 'VFX Breakdown: Marvel\'s Latest Techniques',
      description: 'VFX supervisors from major studios break down the latest visual effects techniques used in blockbuster productions.',
      topic: 'Visual Effects',
      hostName: 'Maria Santos',
      hostImage: 'https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400',
      hostVerified: true,
      participantCount: 0,
      maxParticipants: 400,
      isLive: false,
      isPrivate: false,
      startTime: 'Tomorrow 2:00 PM',
      duration: '2h',
      tags: ['VFX', 'Marvel', 'Breakdown', 'Technical'],
      category: 'design',
      featured: true,
      trending: false,
      language: 'English',
      recordingEnabled: true,
      speakers: [],
      audience: []
    }
  ];

  const filteredRooms = rooms.filter(room => {
    const matchesTab = 
      (activeTab === 'live' && room.isLive) ||
      (activeTab === 'upcoming' && !room.isLive) ||
      (activeTab === 'featured' && room.featured) ||
      (activeTab === 'following');
    
    const matchesCategory = selectedCategory === 'all' || room.category === selectedCategory;
    const matchesSearch = room.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesTab && matchesCategory && matchesSearch;
  });

  const joinRoom = (roomId: string) => {
    setJoinedRoom(roomId);
    setIsMuted(true);
    setHandRaised(false);
  };

  const leaveRoom = () => {
    setJoinedRoom(null);
    setIsMuted(true);
    setHandRaised(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleHandRaise = () => {
    setHandRaised(!handRaised);
  };

  const currentRoom = joinedRoom ? rooms.find(r => r.id === joinedRoom) : null;

  if (joinedRoom && currentRoom) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 text-white">
        {/* Room Header */}
        <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={leaveRoom}
                className="text-white/70 hover:text-white transition-colors"
              >
                ←
              </button>
              <div>
                <h1 className="text-xl font-bold">{currentRoom.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-white/70">
                  <span>{currentRoom.participantCount} people</span>
                  <span>•</span>
                  <span>Started {currentRoom.startTime}</span>
                  {currentRoom.recordingEnabled && (
                    <>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span>Recording</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-6">
          {/* Speakers Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Mic className="h-5 w-5 mr-2" />
              Speakers ({currentRoom.speakers.length})
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {currentRoom.speakers.map((speaker) => (
                <div key={speaker.id} className="text-center">
                  <div className="relative mb-3">
                    <img 
                      src={speaker.image} 
                      alt={speaker.name}
                      className={`w-20 h-20 rounded-2xl mx-auto object-cover ${
                        speaker.isMuted ? 'opacity-60' : 'ring-2 ring-green-400'
                      }`}
                    />
                    {speaker.isHost && (
                      <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-1">
                        <Crown className="h-3 w-3 text-black" />
                      </div>
                    )}
                    {speaker.isModerator && !speaker.isHost && (
                      <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-1">
                        <Star className="h-3 w-3 text-white" />
                      </div>
                    )}
                    {speaker.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                        <Star className="h-3 w-3 text-white fill-current" />
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-center">
                      {speaker.isMuted ? (
                        <MicOff className="h-4 w-4 text-red-400" />
                      ) : (
                        <Mic className="h-4 w-4 text-green-400" />
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-medium">{speaker.name}</div>
                  <div className="text-xs text-white/60">{speaker.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Audience Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Audience ({currentRoom.audience.length + 200})
            </h2>
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {/* Show some audience members */}
              {currentRoom.audience.map((person) => (
                <div key={person.id} className="text-center">
                  <div className="relative mb-2">
                    <img 
                      src={person.image} 
                      alt={person.name}
                      className="w-12 h-12 rounded-xl mx-auto object-cover"
                    />
                    {person.handRaised && (
                      <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-1">
                        <Hand className="h-3 w-3 text-black" />
                      </div>
                    )}
                    {person.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                        <Star className="h-2 w-2 text-white fill-current" />
                      </div>
                    )}
                  </div>
                  <div className="text-xs font-medium truncate">{person.name}</div>
                </div>
              ))}
              
              {/* Placeholder audience members */}
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={`placeholder-${index}`} className="text-center">
                  <div className="w-12 h-12 rounded-xl mx-auto bg-white/10 mb-2"></div>
                  <div className="text-xs text-white/40">+{200 - index}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Room Description */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <h3 className="font-semibold mb-3">About this room</h3>
            <p className="text-white/80 leading-relaxed mb-4">{currentRoom.description}</p>
            <div className="flex flex-wrap gap-2">
              {currentRoom.tags.map((tag, index) => (
                <span key={index} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm border-t border-white/10 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={leaveRoom}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                Leave quietly
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={toggleHandRaise}
                className={`p-3 rounded-full transition-colors ${
                  handRaised 
                    ? 'bg-yellow-500 text-black' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <Hand className="h-5 w-5" />
              </button>
              
              <button 
                onClick={toggleMute}
                className={`p-3 rounded-full transition-colors ${
                  isMuted 
                    ? 'bg-red-500 text-white' 
                    : 'bg-green-500 text-white'
                }`}
              >
                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Radio className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">Live Audio Rooms</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Join the
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Conversation
              </span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Connect with industry professionals in real-time audio conversations. 
              Share knowledge, network, and learn from the best in entertainment.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">24</div>
                <div className="text-sm text-indigo-200">Live Rooms</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">1.2K</div>
                <div className="text-sm text-indigo-200">Active Users</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">18</div>
                <div className="text-sm text-indigo-200">Upcoming</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">156</div>
                <div className="text-sm text-indigo-200">This Week</div>
              </div>
            </div>

            <button 
              onClick={() => setShowCreateRoom(true)}
              className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto"
            >
              <Plus className="h-4 w-4" />
              <span>Start a Room</span>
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
                placeholder="Search rooms, topics, or hosts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filter</span>
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex space-x-2 overflow-x-auto pb-2 mb-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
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

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredRooms.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Room Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{room.title}</h3>
                      {room.isLive && (
                        <div className="flex items-center space-x-1 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span>LIVE</span>
                        </div>
                      )}
                      {room.featured && (
                        <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                          FEATURED
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">{room.description}</p>
                    
                    {/* Host Info */}
                    <div className="flex items-center space-x-3">
                      <img 
                        src={room.hostImage} 
                        alt={room.hostName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <div className="flex items-center space-x-1">
                          <span className="font-medium text-gray-900 text-sm">{room.hostName}</span>
                          {room.hostVerified && (
                            <Star className="h-3 w-3 text-blue-500 fill-current" />
                          )}
                        </div>
                        <div className="text-xs text-gray-500">Host</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <div className="flex items-center space-x-1 text-gray-600 mb-1">
                      <Users className="h-4 w-4" />
                      <span className="text-sm font-medium">{room.participantCount}</span>
                    </div>
                    <div className="text-xs text-gray-500">{room.startTime}</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Room Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{room.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Globe className="h-4 w-4" />
                      <span>{room.language}</span>
                    </div>
                    {room.recordingEnabled && (
                      <div className="flex items-center space-x-1 text-red-500">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>Recording</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-purple-600 transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className="text-gray-400 hover:text-purple-600 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Speakers Preview */}
              {room.speakers.length > 0 && (
                <div className="p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      Speakers ({room.speakers.length})
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    {room.speakers.slice(0, 4).map((speaker) => (
                      <div key={speaker.id} className="relative">
                        <img 
                          src={speaker.image} 
                          alt={speaker.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        {speaker.isHost && (
                          <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-0.5">
                            <Crown className="h-2 w-2 text-black" />
                          </div>
                        )}
                      </div>
                    ))}
                    {room.speakers.length > 4 && (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                        +{room.speakers.length - 4}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Join Button */}
              <div className="p-6 pt-4">
                <button 
                  onClick={() => joinRoom(room.id)}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                    room.isLive
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-lg hover:shadow-green-500/25'
                      : 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:shadow-lg hover:shadow-purple-500/25'
                  }`}
                >
                  {room.isLive ? 'Join Room' : 'Set Reminder'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
            Load More Rooms
          </button>
        </div>
      </div>

      {/* Create Room Modal */}
      {showCreateRoom && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Start a Room</h3>
                <button 
                  onClick={() => setShowCreateRoom(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Title
                  </label>
                  <input
                    type="text"
                    placeholder="What's your room about?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe what you'll be discussing..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                      <option>Film & Cinema</option>
                      <option>Television</option>
                      <option>Music & Audio</option>
                      <option>Photography</option>
                      <option>Design & VFX</option>
                      <option>Industry Business</option>
                      <option>Learning & Tips</option>
                      <option>Networking</option>
                      <option>Technology</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Participants
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                      <option>50 people</option>
                      <option>100 people</option>
                      <option>200 people</option>
                      <option>500 people</option>
                      <option>Unlimited</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Settings
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Enable recording</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Private room (invite only)</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span>Allow hand raising</span>
                    </label>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setShowCreateRoom(false)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:shadow-lg transition-all duration-200">
                    Start Room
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