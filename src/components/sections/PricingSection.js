'use client';

import { useState } from 'react';
import { Check, Star, Zap, Crown, Building, Rocket } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Community',
      icon: Star,
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for individual users and community members',
      color: 'from-blue-500 to-cyan-400',
      popular: false,
      features: [
        'Snap photos and create topics',
        'Browse public discussions',
        'Basic search functionality',
        'Anonymous posting',
        'View entity history',
        'Community voting',
        'Mobile app access',
        'Basic support'
      ],
      limitations: [
        '10 posts per month',
        'Standard search only',
        'Community support'
      ]
    },
    {
      name: 'Pro',
      icon: Zap,
      price: { monthly: 9.99, annual: 99.99 },
      description: 'Enhanced features for power users and advocates',
      color: 'from-purple-500 to-pink-500',
      popular: true,
      features: [
        'Everything in Community',
        'Unlimited posts and searches',
        'Priority visibility for posts',
        'Advanced search filters',
        'Notification alerts',
        'Enhanced reporting tools',
        'Trending insights',
        'Priority support',
        'Export data',
        'Custom alerts'
      ],
      limitations: []
    },
    {
      name: 'Business',
      icon: Building,
      price: { monthly: 29.99, annual: 299.99 },
      description: 'For businesses wanting to manage their reputation',
      color: 'from-green-500 to-emerald-400',
      popular: false,
      features: [
        'Everything in Pro',
        'Entity claiming & verification',
        'Business dashboard',
        'Reputation management',
        'Response tools',
        'Analytics & insights',
        'Verified business badge',
        'API access (limited)',
        'Team management',
        'Custom branding'
      ],
      limitations: []
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: { monthly: 99.99, annual: 999.99 },
      description: 'Full-scale solution for organizations and cities',
      color: 'from-orange-500 to-red-500',
      popular: false,
      features: [
        'Everything in Business',
        'Full API access',
        'Bulk entity management',
        'Advanced moderation tools',
        'White-label solutions',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantees',
        'Custom analytics',
        'Priority development'
      ],
      limitations: []
    }
  ];

  const faqs = [
    {
      question: 'Is MessageYou really free?',
      answer: 'Yes! Our Community plan is completely free and includes all core features needed for civic engagement. We believe everyone deserves access to community safety tools.'
    },
    {
      question: 'How does the AI recognition work?',
      answer: 'Our proprietary AI uses advanced computer vision to identify people, places, objects, and license plates while maintaining privacy. All processing is done securely and ethically.'
    },
    {
      question: 'Can businesses respond to reports?',
      answer: 'Absolutely! Business and Enterprise plans include tools for claiming entities, responding to reports, and managing reputation through our verified dashboard.'
    },
    {
      question: 'Is my data safe and private?',
      answer: 'Privacy is our top priority. We use end-to-end encryption, never sell personal data, and give users full control over their information and posts.'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-green-500/5 animate-gradient"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Simple Pricing</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            Start free, upgrade when you need more. No hidden fees, no surprises.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-lg ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${
                isAnnual ? 'bg-blue-500' : 'bg-gray-600'
              }`}
            >
              <div className={`absolute w-6 h-6 bg-white rounded-full top-1 transition-transform duration-300 ${
                isAnnual ? 'translate-x-9' : 'translate-x-1'
              }`}></div>
            </button>
            <span className={`text-lg ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Annual 
              <span className="text-green-400 text-sm ml-1">(Save 17%)</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = isAnnual ? plan.price.annual : plan.price.monthly;
            const period = isAnnual ? 'year' : 'month';
            
            return (
              <Card
                key={index}
                variant={plan.popular ? "glow" : "glass"}
                className={`p-8 relative ${plan.popular ? 'scale-105 border-blue-500/50' : ''} h-full flex flex-col`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Rocket className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">
                      ${price === 0 ? '0' : price}
                    </span>
                    {price > 0 && <span className="text-gray-400">/{period}</span>}
                  </div>
                </div>

                {/* Features */}
                <div className="flex-grow">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.limitations.length > 0 && (
                    <div className="border-t border-white/10 pt-4 mb-6">
                      <div className="text-gray-400 text-xs mb-2">Limitations:</div>
                      <ul className="space-y-1">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="text-gray-500 text-xs">
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <Button
                  variant={plan.popular ? "primary" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  {price === 0 ? 'Get Started Free' : 'Start Free Trial'}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <Card variant="glass" className="p-12">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Frequently Asked Questions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-lg font-semibold text-white">{faq.question}</h4>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PricingSection;
