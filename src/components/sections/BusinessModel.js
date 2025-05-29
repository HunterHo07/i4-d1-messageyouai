'use client';

import { Users, Building, Crown, TrendingUp } from 'lucide-react';
import Card from '@/components/ui/Card';

const BusinessModel = () => {
  const revenueStreams = [
    {
      icon: Users,
      title: 'Freemium Subscriptions',
      percentage: '70%',
      description: 'Pro ($9.99/mo) and Business ($29.99/mo) plans',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Building,
      title: 'Enterprise Solutions',
      percentage: '20%',
      description: 'Custom solutions for cities and organizations',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Crown,
      title: 'API Licensing',
      percentage: '8%',
      description: 'Third-party integrations and partnerships',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Premium Features',
      percentage: '2%',
      description: 'Advanced analytics and priority support',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Business Model</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Proven freemium model with multiple revenue streams and strong unit economics.
          </p>
        </div>

        {/* Revenue Streams */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {revenueStreams.map((stream, index) => {
            const Icon = stream.icon;
            return (
              <Card key={index} variant="glass" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${stream.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <div className={`text-3xl font-bold bg-gradient-to-r ${stream.color} bg-clip-text text-transparent mb-3`}>
                  {stream.percentage}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3">{stream.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{stream.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Financial Projections */}
        <Card variant="gradient" className="p-12">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">3-Year Financial Projections</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Year 1</div>
              <div className="text-4xl font-bold gradient-text mb-2">$1.2M</div>
              <div className="text-gray-300 mb-4">ARR</div>
              <div className="text-sm text-gray-400">100K users • 90% free, 10% paid</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Year 2</div>
              <div className="text-4xl font-bold gradient-text mb-2">$8.5M</div>
              <div className="text-gray-300 mb-4">ARR</div>
              <div className="text-sm text-gray-400">500K users • 85% free, 15% paid</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Year 3</div>
              <div className="text-4xl font-bold gradient-text mb-2">$35M</div>
              <div className="text-gray-300 mb-4">ARR</div>
              <div className="text-sm text-gray-400">2M users • 80% free, 20% paid</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default BusinessModel;
