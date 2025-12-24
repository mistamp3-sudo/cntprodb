import React from 'react';
import { CheckCircle, Crown, ArrowRight, Download, Calendar } from 'lucide-react';

interface SubscriptionSuccessProps {
  onContinue: () => void;
}

export default function SubscriptionSuccess({ onContinue }: SubscriptionSuccessProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8 text-center">
        {/* Success Icon */}
        <div className="bg-green-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to CNTPRO Pro! 🎉
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Your subscription has been activated successfully. You now have access to all Pro features 
          where your talent is celebrated, not just tolerated.
        </p>

        {/* Pro Features Unlocked */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Crown className="h-6 w-6 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Pro Features Unlocked</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Unlimited job applications</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Post unlimited jobs</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Featured job listings</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Direct messaging</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Priority support</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Advanced analytics</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</div>
              <span>Complete your profile to attract better opportunities</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</div>
              <span>Start applying to unlimited jobs in your field</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</div>
              <span>Connect with industry professionals in your network</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onContinue}
            className="group bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>Start Exploring</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Download Receipt</span>
          </button>
        </div>

        {/* Support Info */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            Need help getting started? Our support team is here for you.
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm">
            <a href="mailto:support@cntpro.com" className="text-purple-600 hover:text-purple-700 font-medium">
              Contact Support
            </a>
            <span className="text-gray-300">•</span>
            <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>Manage Subscription</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}