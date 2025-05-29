'use client';

import { Eye, Brain, Shield, Network, Zap, Globe } from 'lucide-react';
import Card from '@/components/ui/Card';

const CompetitiveAdvantages = () => {
  const advantages = [
    {
      icon: Eye,
      title: 'Visual-First Approach',
      description: 'No typing addresses or names needed - just point and discover',
      competitors: 'Text-based search only',
      us: 'Photo = instant search + start',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Brain,
      title: 'AI Entity Mapping',
      description: 'Proprietary technology links visual elements to real-world entities',
      competitors: 'Manual tagging and categorization',
      us: 'Automatic AI recognition & linking',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Anonymous Yet Accountable',
      description: 'Safe reporting without fear while maintaining community trust',
      competitors: 'Either anonymous OR accountable',
      us: 'Both anonymous AND accountable',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Network,
      title: 'Universal Entity Coverage',
      description: 'Works for people, places, objects, events - anything visual',
      competitors: 'Limited to specific categories',
      us: 'Universal visual entity mapping',
      color: 'from-orange-500 to-yellow-400'
    },
    {
      icon: Zap,
      title: 'Real-Time Civic Memory',
      description: 'Persistent history that creates lasting community knowledge',
      competitors: 'Temporary posts that disappear',
      us: 'Permanent, searchable civic memory',
      color: 'from-red-500 to-pink-400'
    },
    {
      icon: Globe,
      title: 'Cross-Platform Aggregation',
      description: 'Unifies scattered information from multiple sources',
      competitors: 'Siloed platforms with isolated data',
      us: 'Unified civic information layer',
      color: 'from-indigo-500 to-purple-400'
    }
  ];

  const competitorComparison = [
    {
      category: 'Search Method',
      competitors: {
        'Facebook/Reddit': 'Text search in groups',
        'Google Reviews': 'Business name required',
        'Nextdoor': 'Location-based browsing',
        'Citizen': 'Crime reports only'
      },
      messageYou: 'Visual search - just snap a photo'
    },
    {
      category: 'Entity Coverage',
      competitors: {
        'Facebook/Reddit': 'Limited to posts/groups',
        'Google Reviews': 'Businesses only',
        'Nextdoor': 'Neighborhood-specific',
        'Citizen': 'Crime incidents only'
      },
      messageYou: 'People, places, objects, vehicles - everything'
    },
    {
      category: 'Data Persistence',
      competitors: {
        'Facebook/Reddit': 'Posts can be deleted',
        'Google Reviews': 'Reviews can be removed',
        'Nextdoor': 'Limited history',
        'Citizen': 'Police reports only'
      },
      messageYou: 'Permanent civic memory - truth preserved'
    },
    {
      category: 'AI Integration',
      competitors: {
        'Facebook/Reddit': 'Basic content moderation',
        'Google Reviews': 'Spam detection only',
        'Nextdoor': 'Limited AI features',
        'Citizen': 'Location-based alerts'
      },
      messageYou: 'Advanced computer vision + entity mapping'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Our Competitive Edge</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Six fundamental advantages that make MessageYou the 
            <span className="text-blue-400 font-semibold"> only platform</span> of its kind.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card 
                key={index} 
                variant="glass" 
                className="p-8 group hover:scale-105 transition-all duration-300"
                tilt={true}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${advantage.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {advantage.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed mb-6">
                  {advantage.description}
                </p>

                <div className="space-y-3">
                  <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <div className="text-red-400 text-sm font-semibold mb-1">Competitors:</div>
                    <div className="text-gray-300 text-sm">{advantage.competitors}</div>
                  </div>
                  
                  <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="text-green-400 text-sm font-semibold mb-1">MessageYou:</div>
                    <div className="text-gray-300 text-sm">{advantage.us}</div>
                  </div>
                </div>

                <div className={`mt-6 h-1 bg-gradient-to-r ${advantage.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </Card>
            );
          })}
        </div>

        {/* Detailed Comparison Table */}
        <Card variant="glass" className="p-8 mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Head-to-Head Comparison
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 px-4 text-white font-semibold">Feature</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-semibold">Facebook/Reddit</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-semibold">Google Reviews</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-semibold">Nextdoor</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-semibold">Citizen</th>
                  <th className="text-left py-4 px-4 text-blue-400 font-semibold">MessageYou</th>
                </tr>
              </thead>
              <tbody>
                {competitorComparison.map((row, index) => (
                  <tr key={index} className="border-b border-white/10">
                    <td className="py-4 px-4 text-white font-semibold">{row.category}</td>
                    <td className="py-4 px-4 text-gray-400 text-sm">{row.competitors['Facebook/Reddit']}</td>
                    <td className="py-4 px-4 text-gray-400 text-sm">{row.competitors['Google Reviews']}</td>
                    <td className="py-4 px-4 text-gray-400 text-sm">{row.competitors['Nextdoor']}</td>
                    <td className="py-4 px-4 text-gray-400 text-sm">{row.competitors['Citizen']}</td>
                    <td className="py-4 px-4 text-green-400 text-sm font-semibold">{row.messageYou}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Market Opportunity */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
            The Market Opportunity
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-5xl font-bold gradient-text mb-4">$0</div>
              <div className="text-xl font-semibold text-white mb-2">Direct Competitors</div>
              <div className="text-gray-300">No visual-first civic platform exists</div>
            </div>
            
            <div>
              <div className="text-5xl font-bold gradient-text mb-4">2.1B</div>
              <div className="text-xl font-semibold text-white mb-2">Target Users</div>
              <div className="text-gray-300">Urban/suburban residents globally</div>
            </div>
            
            <div>
              <div className="text-5xl font-bold gradient-text mb-4">$50B+</div>
              <div className="text-xl font-semibold text-white mb-2">Market Size</div>
              <div className="text-gray-300">Social platforms + civic tech combined</div>
            </div>
          </div>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            We're not competing in an existing market - we're 
            <span className="text-blue-400 font-semibold"> creating an entirely new category</span> of 
            visual-first civic infrastructure that every community needs.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default CompetitiveAdvantages;
