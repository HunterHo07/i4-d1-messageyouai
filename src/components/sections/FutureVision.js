'use client';

import { Eye, Globe, Brain, Users, Zap, Shield } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const FutureVision = () => {
  const visionItems = [
    {
      icon: Globe,
      title: 'Global Civic Infrastructure',
      description: 'A worldwide network of interconnected communities sharing truth and building trust.',
      timeline: '2025-2027',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Brain,
      title: 'Advanced AI Capabilities',
      description: 'Predictive analytics, sentiment analysis, and automated fact-checking at scale.',
      timeline: '2025',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Government Partnerships',
      description: 'Official integrations with city governments and civic organizations worldwide.',
      timeline: '2026',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Shield,
      title: 'Verified Truth Network',
      description: 'Blockchain-based verification system ensuring information integrity and authenticity.',
      timeline: '2027',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Future Vision</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Our long-term vision for transforming civic engagement and building a more transparent world.
          </p>
        </div>

        {/* Vision Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {visionItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} variant="glass" className="p-8 group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <span className="text-sm text-gray-400">{item.timeline}</span>
                </div>
                
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
                
                <div className={`mt-6 h-1 bg-gradient-to-r ${item.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Be Part of the Future
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join us in building the world's first visual-first civic platform. Together, we can create 
            communities where truth prevails and trust flourishes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button variant="primary" size="lg" icon={<Eye className="w-5 h-5" />}>
              Join Our Mission
            </Button>
            <Button variant="outline" size="lg" icon={<Zap className="w-5 h-5" />}>
              Get Updates
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default FutureVision;
