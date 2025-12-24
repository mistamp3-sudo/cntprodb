import { loadStripe } from '@stripe/stripe-js';

// Initialize Stripe
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

if (!stripePublishableKey) {
  console.warn('Stripe publishable key not found. Please add VITE_STRIPE_PUBLISHABLE_KEY to your .env file.');
}

export const stripePromise = loadStripe(stripePublishableKey || 'pk_test_placeholder');

// Stripe price IDs for different plans
export const STRIPE_PRICES = {
  monthly: import.meta.env.VITE_STRIPE_MONTHLY_PRICE_ID || 'price_monthly_placeholder',
  annual: import.meta.env.VITE_STRIPE_ANNUAL_PRICE_ID || 'price_annual_placeholder',
} as const;

// Subscription plan types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  stripePriceId: string;
  features: string[];
  popular?: boolean;
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Pro',
    price: '$29',
    period: '/month',
    stripePriceId: STRIPE_PRICES.monthly,
    features: [
      'Apply to unlimited jobs',
      'Post up to 3 jobs per month',
      'Advanced search filters',
      'Direct messaging with employers',
      'Priority application status',
      'Job application analytics',
      'Save unlimited jobs',
      'Basic profile verification'
    ],
    popular: false
  },
  {
    id: 'annual',
    name: 'Annual Pro',
    price: '$199',
    period: '/year',
    stripePriceId: STRIPE_PRICES.annual,
    features: [
      'All Monthly Pro features',
      'Post unlimited jobs',
      'Featured job listings',
      'Advanced candidate filtering',
      'Bulk messaging tools',
      'Detailed hiring analytics',
      'Priority customer support',
      'Early access to new features',
      'Enhanced profile verification',
      'Industry networking events access'
    ],
    popular: true
  }
];

export async function createCheckoutSession(priceId: string, userId?: string) {
  try {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    const apiUrl = `${supabaseUrl}/functions/v1/create-checkout-session`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId,
        userId,
        successUrl: `${window.location.origin}/subscription/success`,
        cancelUrl: `${window.location.origin}/subscription`,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create checkout session');
    }

    const { sessionId, url } = await response.json();
    return { sessionId, url };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
}

export async function createCustomerPortalSession(customerId: string) {
  try {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    const apiUrl = `${supabaseUrl}/functions/v1/create-portal-session`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerId,
        returnUrl: `${window.location.origin}/subscription`,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create portal session');
    }

    const { url } = await response.json();
    return url;
  } catch (error) {
    console.error('Error creating portal session:', error);
    throw error;
  }
}