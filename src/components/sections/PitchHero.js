'use client';

import { TrendingUp, DollarSign, Users, Target } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import MatrixRain from '@/components/effects/MatrixRain';

const PitchHero = () => {
  const keyMetrics = [
    {
      icon: DollarSign,
      value: '$50B+',
      label: 'Market Opportunity',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Users,
      value: '2.1B',
      label: 'Target Users',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Target,
      value: '0',
      label: 'Direct Competitors',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      value: '400%',
      label: 'Market Growth',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain opacity={0.04} speed={1.2} density={0.5} />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-800/90"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Investment Opportunity Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full mb-8">
            <TrendingUp className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-blue-400 font-semibold">Series A Investment Opportunity</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="block gradient-text mb-4">MessageYou</span>
            <span className="block text-white text-3xl md:text-4xl font-normal">
              The Future of Civic Engagement
            </span>
          </h1>

          {/* Value Proposition */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            The world's first <span className="text-blue-400 font-semibold">visual-first civic platform</span> where 
            users snap photos to instantly access community discussions, reports, and truth. 
            <span className="text-green-400 font-semibold"> $50B+ market opportunity</span> with 
            <span className="text-purple-400 font-semibold"> zero direct competitors</span>.
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {keyMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <Card 
                  key={index} 
                  variant="glass" 
                  className="p-6 text-center group hover:scale-105 transition-all duration-300"
                  tilt={true}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className={`text-3xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-2`}>
                    {metric.value}
                  </div>
                  
                  <div className="text-gray-400 text-sm">{metric.label}</div>
                </Card>
              );
            })}
          </div>

          {/* Investment Highlight */}
          <Card variant="glass" className="p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Why Invest in MessageYou?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-white mb-2">First-Mover Advantage</h3>
                <p className="text-gray-400">Creating an entirely new category of visual-first civic infrastructure</p>
              </div>
              
              <div className="text-center">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-white mb-2">Massive Market</h3>
                <p className="text-gray-400">2.1B urban residents need better civic engagement tools</p>
              </div>
              
              <div className="text-center">
                <div className="text-5xl mb-4">💎</div>
                <h3 className="text-xl font-bold text-white mb-2">Proven Team</h3>
                <p className="text-gray-400">World-class team from Google, Facebook, Tesla, and Apple</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-2">Seeking $5M Series A</div>
                <div className="text-gray-300">To scale platform, expand team, and capture market leadership</div>
              </div>
            </div>
          </Card>

          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              variant="primary"
              size="xl"
              icon={<DollarSign className="w-6 h-6" />}
              className="group"
            >
              Schedule Investor Meeting
              <TrendingUp className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="xl"
              icon={<Target className="w-6 h-6" />}
            >
              Download Pitch Deck
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default PitchHero;
