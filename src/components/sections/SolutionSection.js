'use client';

import { Camera, Brain, MessageCircle, Search, Vote, History, Shield, Zap } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const SolutionSection = () => {
  const features = [
    {
      icon: Camera,
      title: 'Visual-First Input',
      description: 'Snap a photo of any person, place, or object to instantly start or join discussions.',
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: Brain,
      title: 'AI Entity Mapping',
      description: 'Advanced AI automatically maps images to real-world entities and surfaces existing reports.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: MessageCircle,
      title: 'Public Discussions',
      description: 'Anonymous yet accountable posting system for scam alerts, reviews, and civic reports.',
      color: 'from-green-500 to-emerald-400',
    },
    {
      icon: Search,
      title: 'Universal Search',
      description: 'Search by face, license plate, location, or keyword to find reputation and history.',
      color: 'from-orange-500 to-yellow-400',
    },
    {
      icon: Vote,
      title: 'Community Voting',
      description: 'Crowd-sourced verification system to validate reports and filter misinformation.',
      color: 'from-red-500 to-pink-400',
    },
    {
      icon: History,
      title: 'Persistent Memory',
      description: 'Unified timeline of all reports and interactions for each entity - truth that can\'t be deleted.',
      color: 'from-indigo-500 to-purple-400',
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Protect Communities',
      description: 'Early warning system for scams, dangerous individuals, and fraudulent businesses.',
      stat: '90%',
      statLabel: 'Scam Prevention',
    },
    {
      icon: Zap,
      title: 'Instant Recognition',
      description: 'No need to know names, contacts, or platforms - just point and discover.',
      stat: '<1s',
      statLabel: 'Recognition Time',
    },
    {
      icon: MessageCircle,
      title: 'Unified Platform',
      description: 'All civic information in one place - no more scattered reports across platforms.',
      stat: '100%',
      statLabel: 'Information Centralized',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-green-500/5 animate-gradient"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">The Solution</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            A revolutionary platform that transforms how communities share information, 
            <span className="text-green-400 font-semibold"> protect each other</span>, and 
            <span className="text-blue-400 font-semibold"> build trust</span> through visual-first civic engagement.
          </p>
        </div>

        {/* Core Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                variant="glass" 
                className="p-8 group hover:scale-105 transition-all duration-300"
                tilt={true}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                <div className={`mt-6 h-1 bg-gradient-to-r ${feature.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </Card>
            );
          })}
        </div>

        {/* Key Benefits */}
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            Why MessageYou Changes Everything
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} variant="gradient" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  
                  <div className="text-4xl font-bold gradient-text mb-2">{benefit.stat}</div>
                  <div className="text-sm text-gray-400 mb-4">{benefit.statLabel}</div>
                  
                  <h4 className="text-xl font-bold text-white mb-4">{benefit.title}</h4>
                  <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <Card variant="glass" className="p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Build a Safer Community?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join the movement to create transparent, accountable communities where 
            <span className="text-green-400 font-semibold"> good actions shine</span> and 
            <span className="text-red-400 font-semibold"> bad actors can't hide</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              variant="primary"
              size="lg"
              icon={<Camera className="w-5 h-5" />}
            >
              Try Live Demo
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              icon={<MessageCircle className="w-5 h-5" />}
            >
              Join Community
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default SolutionSection;
