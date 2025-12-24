# Stripe Integration Setup Guide

## Overview
This guide will help you set up Stripe payments for CNTPRO subscriptions.

## 1. Create Stripe Account
1. Go to [stripe.com](https://stripe.com) and create an account
2. Complete your business verification
3. Navigate to the Dashboard

## 2. Get API Keys
1. In Stripe Dashboard, go to **Developers > API Keys**
2. Copy your **Publishable key** (starts with `pk_test_` or `pk_live_`)
3. Copy your **Secret key** (starts with `sk_test_` or `sk_live_`)

## 3. Create Products and Prices
1. Go to **Products** in Stripe Dashboard
2. Click **Add Product**

### Monthly Plan
- **Name**: CNTPRODB Pro Monthly
- **Description**: Monthly subscription to CNTPRODB Pro
- **Pricing**: $29.00 USD, Recurring monthly
- **Copy the Price ID** (starts with `price_`)

### Annual Plan
- **Name**: CNTPRODB Pro Annual
- **Description**: Annual subscription to CNTPRODB Pro (43% savings)
- **Pricing**: $199.00 USD, Recurring yearly
- **Copy the Price ID** (starts with `price_`)

## 4. Environment Variables
Add these to your `.env` file:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_STRIPE_MONTHLY_PRICE_ID=price_your_monthly_price_id_here
VITE_STRIPE_ANNUAL_PRICE_ID=price_your_annual_price_id_here
```

## 5. Backend Setup (Required)
You'll need a backend server to handle:
- Creating checkout sessions
- Managing webhooks
- Customer portal sessions

### Example Node.js/Express Backend Routes:

```javascript
// Create checkout session
app.post('/api/create-checkout-session', async (req, res) => {
  const { priceId, userId, successUrl, cancelUrl } = req.body;
  
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price: priceId,
      quantity: 1,
    }],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    client_reference_id: userId,
  });
  
  res.json({ sessionId: session.id });
});

// Create customer portal session
app.post('/api/create-portal-session', async (req, res) => {
  const { customerId, returnUrl } = req.body;
  
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  
  res.json({ url: session.url });
});

// Webhook handler
app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'customer.subscription.created':
      // Handle new subscription
      break;
    case 'customer.subscription.updated':
      // Handle subscription changes
      break;
    case 'customer.subscription.deleted':
      // Handle subscription cancellation
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({received: true});
});
```

## 6. Webhook Configuration
1. In Stripe Dashboard, go to **Developers > Webhooks**
2. Click **Add endpoint**
3. Set endpoint URL to your backend webhook handler
4. Select events to listen for:
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`

## 7. Testing
1. Use Stripe's test card numbers:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
2. Test the complete subscription flow
3. Verify webhooks are received

## 8. Going Live
1. Switch to live API keys
2. Update webhook endpoints to production URLs
3. Test with real payment methods
4. Enable live mode in Stripe Dashboard

## Security Best Practices
- Never expose secret keys in frontend code
- Always validate webhooks with signatures
- Use HTTPS for all endpoints
- Implement proper error handling
- Log all payment events for debugging

## Additional Features
- **Customer Portal**: Let users manage their subscriptions
- **Proration**: Handle plan changes mid-cycle
- **Dunning Management**: Handle failed payments
- **Tax Calculation**: Use Stripe Tax for automatic tax handling
- **Coupons**: Create discount codes for promotions

## Support
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com)
- [React Stripe.js Docs](https://stripe.com/docs/stripe-js/react)