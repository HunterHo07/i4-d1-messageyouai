'use client';

import { Crown, Zap, Users, Gift, Star, Shield } from 'lucide-react';
import Card from '@/components/ui/Card';

const EarlyAdopterBenefits = () => {
  const benefits = [
    {
      icon: Crown,
      title: 'Founder Status',
      description: 'Permanent founder badge and recognition in the community',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Zap,
      title: 'Lifetime Premium',
      description: 'Free access to all premium features forever',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Users,
      title: 'Direct Access',
      description: 'Monthly calls with founders and product team',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Gift,
      title: 'Exclusive Perks',
      description: 'Early access to new features and beta programs',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Star,
      title: 'Feature Influence',
      description: 'Vote on new features and shape the roadmap',
      color: 'from-red-500 to-pink-400'
    },
    {
      icon: Shield,
      title: 'Priority Support',
      description: 'Dedicated support channel and faster response times',
      color: 'from-indigo-500 to-purple-400'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Early Adopter Benefits</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Exclusive perks and lifetime benefits for our founding community members.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                variant="glass" 
                className="p-8 text-center group hover:scale-105 transition-all duration-300"
                tilt={true}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>

                <div className={`mt-6 h-1 bg-gradient-to-r ${benefit.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </Card>
            );
          })}
        </div>

        {/* Community Stats */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Join Our Growing Community</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">10,000+</div>
              <div className="text-gray-300">Early Members</div>
            </div>
            
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">25</div>
              <div className="text-gray-300">Cities</div>
            </div>
            
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">500+</div>
              <div className="text-gray-300">Community Leaders</div>
            </div>
            
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">4.8/5</div>
              <div className="text-gray-300">Satisfaction</div>
            </div>
          </div>
          
          <p className="text-xl text-gray-300 leading-relaxed">
            Join thousands of engaged citizens, community leaders, and changemakers who are 
            building the future of civic engagement together.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default EarlyAdopterBenefits;
