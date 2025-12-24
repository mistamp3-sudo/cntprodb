import React, { useState } from 'react';
import { Crown, CheckCircle, Sparkles, Star, Users, Briefcase, MessageCircle, BarChart3, Shield, Zap, ArrowRight, X, CreditCard } from 'lucide-react';
import StripeCheckout from './StripeCheckout';
import SubscriptionSuccess from './SubscriptionSuccess';
import { subscriptionPlans, SubscriptionPlan } from '../lib/stripe';

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [billingCycle, setBillingCycle] = useState('annual');

  const features = [
    {
      icon: Briefcase,
      title: 'Unlimited Job Applications',
      description: 'Apply to as many opportunities as you want without restrictions'
    },
    {
      icon: Star,
      title: 'Featured Job Postings',
      description: 'Get your job listings seen by more qualified candidates'
    },
    {
      icon: MessageCircle,
      title: 'Direct Messaging',
      description: 'Connect directly with employers and candidates'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track application performance and hiring metrics'
    },
    {
      icon: Users,
      title: 'Priority Support',
      description: 'Get help when you need it with dedicated customer support'
    },
    {
      icon: Shield,
      title: 'Verified Profiles',
      description: 'Enhanced verification to build trust with your network'
    }
  ];

  const testimonials = [
    {
      quote: "CNTPRO Pro transformed my career. I landed my dream cinematographer role within two weeks of upgrading.",
      author: "Marcus Rodriguez",
      role: "Director of Photography",
      image: "https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "As a producer, the unlimited job posting feature has been invaluable. We've found incredible talent for every project.",
      author: "Sarah Chen",
      role: "Executive Producer",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "The direct messaging and analytics features help me make better hiring decisions. Worth every penny.",
      author: "Emma Thompson",
      role: "Casting Director",
      image: "https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const faq = [
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period."
    },
    {
      question: "What happens to my job posts if I downgrade?",
      answer: "Your existing job posts will remain active, but you won't be able to post new jobs until you upgrade again or they expire."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for annual subscriptions. Monthly subscriptions are non-refundable."
    },
    {
      question: "Can I switch between plans?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated based on your billing cycle."
    },
    {
      question: "Is there a free trial?",
      answer: "We offer a 7-day free trial for new users to explore all Pro features before committing to a subscription."
    }
  ];

  const handlePlanSelect = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    setShowCheckout(false);
    setShowSuccess(true);
  };

  const handleCheckoutCancel = () => {
    setShowCheckout(false);
    setSelectedPlan(null);
  };

  const handleSuccessContinue = () => {
    setShowSuccess(false);
    setSelectedPlan(null);
    // Navigate to home or dashboard
    window.location.href = '/';
  };

  if (showSuccess) {
    return <SubscriptionSuccess onContinue={handleSuccessContinue} />;
  }

  if (showCheckout && selectedPlan) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Complete Your Subscription</h2>
              <button
                onClick={handleCheckoutCancel}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <StripeCheckout
              plan={selectedPlan}
              onSuccess={handleCheckoutSuccess}
              onCancel={handleCheckoutCancel}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Crown className="h-8 w-8 text-yellow-400" />
              <span className="text-yellow-400 font-semibold tracking-wide uppercase text-sm">CNTPRO Pro</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Unlock Your
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-500 bg-clip-text text-transparent">
                Creative Potential
              </span>
            </h1>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Join thousands of entertainment professionals who have upgraded to CNTPRO Pro. 
              Get unlimited access to job applications, posting, and premium networking features.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-indigo-300'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`font-medium ${billingCycle === 'annual' ? 'text-white' : 'text-indigo-300'}`}>
                Annual
              </span>
              <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                Save 43%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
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

              {plan.id === 'annual' && (
                <div className="absolute -top-2 -right-2">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    Save 43%
                  </span>
                </div>
              )}
              
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${plan.popular ? 'from-purple-500 to-pink-500' : 'from-blue-500 to-cyan-500'} mb-6`}>
                <Crown className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-2">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600 ml-1">{plan.period}</span>
              </div>
              {plan.id === 'annual' && (
                <div className="text-sm text-green-600 font-medium mb-2">$16.58/month</div>
              )}
              {plan.id === 'annual' && (
                <div className="text-sm text-gray-500 line-through mb-4">$348/year</div>
              )}
              <p className="text-gray-600 mb-6">
                {plan.id === 'monthly' 
                  ? 'Perfect for active job seekers and occasional hirers'
                  : 'Best value for serious professionals and production companies'
                }
              </p>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => handlePlanSelect(plan)}
                className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/25' 
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                <span>Start Free Trial</span>
              </button>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Everything You Need to Succeed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 text-center">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What Our Pro Members Say
          </h2>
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
                    <div className="text-sm text-purple-600">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {faq.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to Elevate Your Career?</h2>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            Join the entertainment database where talent is celebrated, not just tolerated. 
            Start your free trial today and experience the difference.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => handlePlanSelect(subscriptionPlans[1])} // Annual plan
              className="group bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Crown className="h-4 w-4" />
              <span>Start Free Trial</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Contact Sales</span>
            </button>
          </div>

          <div className="mt-6 text-sm text-purple-200">
            No credit card required • Cancel anytime • 30-day money-back guarantee
          </div>
        </div>
      </div>
    </div>
  );
}