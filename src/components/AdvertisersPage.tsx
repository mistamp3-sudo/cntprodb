import React, { useState } from 'react';
import { Target, BarChart3, Globe, Zap, Eye, MessageSquare, Heart, Calendar, Users, Award, Play, Star, TrendingUp, ArrowRight, CheckCircle, DollarSign, Briefcase, Phone, Mail, Download } from 'lucide-react';

export default function AdvertisersPage() {
  const [activePackage, setActivePackage] = useState('premium');

  const audienceStats = [
    { label: "Monthly Active Users", value: "2.5M+", icon: Users, color: "from-blue-500 to-cyan-500" },
    { label: "Industry Professionals", value: "500K+", icon: Award, color: "from-purple-500 to-pink-500" },
    { label: "Content Views", value: "50M+", icon: Eye, color: "from-green-500 to-emerald-500" },
    { label: "Engagement Rate", value: "8.5%", icon: Heart, color: "from-red-500 to-rose-500" }
  ];

  const adFormats = [
    {
      title: "Sponsored Content",
      description: "Native advertising that blends seamlessly with user-generated content",
      features: ["High engagement rates", "Authentic brand integration", "Targeted reach"],
      icon: MessageSquare,
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Video Advertising",
      description: "Premium video placements in our exclusive interview and masterclass content",
      features: ["Pre-roll & mid-roll options", "Interactive overlays", "Brand storytelling"],
      icon: Play,
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Industry Events",
      description: "Sponsor major industry events and connect directly with decision makers",
      features: ["Event partnerships", "Networking opportunities", "Brand visibility"],
      icon: Calendar,
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Talent Partnerships",
      description: "Collaborate with top industry professionals for authentic brand endorsements",
      features: ["Influencer collaborations", "Product placements", "Brand ambassadorships"],
      icon: Star,
      color: "from-green-500 to-teal-500"
    }
  ];

  const packages = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$2,500',
      period: '/month',
      description: 'Perfect for emerging brands looking to enter the entertainment space',
      features: [
        'Sponsored content placement',
        'Basic audience targeting',
        'Monthly performance reports',
        'Email support',
        'Up to 5 campaigns per month'
      ],
      color: 'from-blue-500 to-cyan-500',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$7,500',
      period: '/month',
      description: 'Comprehensive advertising solution for established brands',
      features: [
        'All Starter features',
        'Video advertising placements',
        'Advanced audience targeting',
        'Weekly performance reports',
        'Dedicated account manager',
        'Up to 15 campaigns per month',
        'Event sponsorship opportunities'
      ],
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for major brands and studios',
      features: [
        'All Premium features',
        'Custom advertising formats',
        'White-label solutions',
        'Real-time analytics dashboard',
        'Priority support',
        'Unlimited campaigns',
        'Exclusive partnership opportunities',
        'Custom integration support'
      ],
      color: 'from-yellow-500 to-orange-500',
      popular: false
    }
  ];

  const testimonials = [
    {
      quote: "CNTPRO helped us reach decision-makers we couldn't access through traditional channels. Our ROI increased by 340%.",
      author: "Sarah Mitchell",
      title: "Marketing Director",
      company: "StreamMax Studios",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "The quality of engagement on CNTPRO is unmatched. We're connecting with industry leaders who actually influence purchasing decisions.",
      author: "David Chen",
      title: "Brand Manager",
      company: "TechFilm Solutions",
      image: "https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "Our talent partnership campaign through CNTPRO generated more authentic brand awareness than any previous campaign.",
      author: "Maria Rodriguez",
      title: "VP of Marketing",
      company: "Creative Gear Co.",
      image: "https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Target className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">For Advertisers</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Reach the
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Creative Elite
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
              Connect with the most influential professionals in entertainment. Our platform offers unparalleled access 
              to decision-makers, creatives, and industry leaders who shape culture and drive trends.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Start Advertising</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Download Media Kit</span>
                <Download className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Audience Stats */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Audience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {audienceStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} mb-6`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ad Formats */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Advertising Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {adFormats.map((format, index) => {
              const Icon = format.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${format.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{format.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{format.description}</p>
                  <ul className="space-y-3">
                    {format.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Packages */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Advertising Packages</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Choose the perfect package for your brand's needs. All packages include detailed analytics and performance tracking.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                className={`relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                  pkg.popular ? 'ring-2 ring-purple-500 scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${pkg.color} mb-6`}>
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                  <span className="text-gray-600 ml-1">{pkg.period}</span>
                </div>
                <p className="text-gray-600 mb-6">{pkg.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  pkg.popular 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/25' 
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>
                  {pkg.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose CNTPRO */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose CNTPRO for Advertising?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Global Reach</h3>
              <p className="text-gray-600">Connect with entertainment professionals across 50+ countries and major industry hubs worldwide.</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Premium Audience</h3>
              <p className="text-gray-600">Reach high-value professionals with significant purchasing power and industry influence.</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Proven Results</h3>
              <p className="text-gray-600">Our advertising partners see 3x higher engagement rates compared to traditional platforms.</p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What Our Partners Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.title}</div>
                    <div className="text-sm text-purple-600 font-medium">{testimonial.company}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Advertising?</h2>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            Join leading brands who trust CNTPRODB to connect them with the entertainment industry's most influential professionals.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-5 w-5 text-purple-200" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-5 w-5 text-purple-200" />
              <span>advertising@cntpro.com</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
              <Briefcase className="h-4 w-4" />
              <span>Schedule a Demo</span>
            </button>
            <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download Media Kit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}