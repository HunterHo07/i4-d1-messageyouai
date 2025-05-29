'use client';

import { TrendingUp, Globe, Users, DollarSign } from 'lucide-react';
import Card from '@/components/ui/Card';

const MarketOpportunity = () => {
  const marketData = [
    {
      icon: Globe,
      title: 'Total Addressable Market',
      value: '$50B+',
      description: 'Social platforms + civic tech combined globally',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Users,
      title: 'Serviceable Market',
      value: '2.1B',
      description: 'Urban/suburban residents needing civic tools',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: TrendingUp,
      title: 'Market Growth',
      value: '400%',
      description: 'Increase in online civic engagement since 2020',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: DollarSign,
      title: 'Revenue Opportunity',
      value: '$35M',
      description: 'Projected ARR by Year 3 with 2M users',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Market Opportunity</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            A massive, underserved market ready for disruption with visual-first civic technology.
          </p>
        </div>

        {/* Market Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {marketData.map((data, index) => {
            const Icon = data.icon;
            return (
              <Card key={index} variant="glass" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${data.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <div className={`text-4xl font-bold bg-gradient-to-r ${data.color} bg-clip-text text-transparent mb-3`}>
                  {data.value}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3">{data.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{data.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Market Analysis */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Why Now?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-4">📱</div>
              <h4 className="text-xl font-bold text-white mb-2">Mobile-First Generation</h4>
              <p className="text-gray-300">Visual communication is now the primary mode of digital interaction</p>
            </div>
            
            <div>
              <div className="text-4xl mb-4">🤖</div>
              <h4 className="text-xl font-bold text-white mb-2">AI Revolution</h4>
              <p className="text-gray-300">Computer vision technology has reached mainstream accessibility and accuracy</p>
            </div>
            
            <div>
              <div className="text-4xl mb-4">🏛️</div>
              <h4 className="text-xl font-bold text-white mb-2">Civic Awakening</h4>
              <p className="text-gray-300">Communities demand transparency and better tools for civic engagement</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default MarketOpportunity;
