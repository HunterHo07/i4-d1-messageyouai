'use client';

import { DollarSign, Target, Users, Rocket, TrendingUp, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const InvestmentAsk = () => {
  const fundingUse = [
    {
      icon: Users,
      title: 'Team Expansion',
      percentage: '40%',
      amount: '$2M',
      description: 'Hire 15+ engineers, designers, and AI specialists',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Rocket,
      title: 'Product Development',
      percentage: '30%',
      amount: '$1.5M',
      description: 'Mobile apps, advanced AI, and platform scaling',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: TrendingUp,
      title: 'Marketing & Growth',
      percentage: '20%',
      amount: '$1M',
      description: 'User acquisition and market expansion',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Operations',
      percentage: '10%',
      amount: '$500K',
      description: 'Infrastructure, legal, and operational costs',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Investment Ask</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Seeking $5M Series A to scale the world's first visual-first civic platform.
          </p>
        </div>

        {/* Investment Overview */}
        <Card variant="glass" className="p-12 mb-16 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl font-bold gradient-text mb-4">$5M</div>
            <div className="text-2xl text-white mb-6">Series A Funding Round</div>
            <div className="text-lg text-gray-300 mb-8">
              18-month runway to achieve $10M ARR and Series B readiness
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">15%</div>
                <div className="text-gray-300">Equity Offered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">18mo</div>
                <div className="text-gray-300">Runway</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">$10M</div>
                <div className="text-gray-300">Target ARR</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Use of Funds */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-white mb-12">Use of Funds</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {fundingUse.map((use, index) => {
              const Icon = use.icon;
              return (
                <Card key={index} variant="glass" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-br ${use.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className={`text-3xl font-bold bg-gradient-to-r ${use.color} bg-clip-text text-transparent mb-2`}>
                    {use.percentage}
                  </div>
                  
                  <div className="text-xl font-bold text-white mb-2">{use.amount}</div>
                  <h4 className="text-lg font-bold text-white mb-3">{use.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{use.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Investment Highlights */}
        <Card variant="gradient" className="p-12 mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Why Invest Now?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-4">🎯 Market Timing</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• First-mover in $50B+ market</li>
                <li>• AI technology now mainstream</li>
                <li>• Civic engagement demand at all-time high</li>
                <li>• Mobile-first generation ready</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold text-white mb-4">🚀 Competitive Advantage</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Zero direct competitors</li>
                <li>• Proprietary AI technology</li>
                <li>• Network effects moat</li>
                <li>• Proven team execution</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <Card variant="glass" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Civic Engagement?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join us in building the infrastructure for transparent, accountable communities worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              variant="primary"
              size="lg"
              icon={<Calendar className="w-5 h-5" />}
            >
              Schedule Investor Meeting
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              icon={<DollarSign className="w-5 h-5" />}
            >
              Download Full Deck
            </Button>
          </div>
          
          <div className="mt-8 text-gray-400">
            <p>Contact: investors@messageyou.ai | +1 (555) 123-4567</p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default InvestmentAsk;
