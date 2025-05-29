'use client';

import { useState } from 'react';
import { Camera, Brain, MessageSquare, Search, Vote, History, Shield, Users, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Camera,
      title: 'Photo Upload & Recognition',
      description: 'Advanced computer vision instantly identifies people, places, objects, and license plates from any photo.',
      details: [
        'Real-time image processing',
        'Multi-object detection',
        'Privacy-first recognition',
        'Cross-platform compatibility'
      ],
      color: 'from-blue-500 to-cyan-400',
      demo: 'Upload photo → AI processes → Entity identified in <1 second',
    },
    {
      icon: Brain,
      title: 'AI Entity Mapping',
      description: 'Proprietary AI links visual elements to real-world entities and surfaces existing community knowledge.',
      details: [
        'Entity relationship mapping',
        'Historical data correlation',
        'Confidence scoring',
        'Continuous learning'
      ],
      color: 'from-purple-500 to-pink-500',
      demo: 'Photo analysis → Entity matching → Related reports surfaced',
    },
    {
      icon: MessageSquare,
      title: 'Public Discussion Threads',
      description: 'Anonymous yet accountable posting system with community moderation and verification.',
      details: [
        'Anonymous posting',
        'Community moderation',
        'Thread organization',
        'Real-time updates'
      ],
      color: 'from-green-500 to-emerald-400',
      demo: 'Post report → Community responds → Truth emerges',
    },
    {
      icon: Search,
      title: 'Universal Search Engine',
      description: 'Search by image, text, location, or any combination to find relevant community information.',
      details: [
        'Visual search',
        'Text search',
        'Location-based filtering',
        'Advanced filters'
      ],
      color: 'from-orange-500 to-yellow-400',
      demo: 'Search query → Multiple results → Detailed entity profiles',
    },
    {
      icon: Vote,
      title: 'Community Verification',
      description: 'Crowd-sourced voting system validates reports and builds community trust scores.',
      details: [
        'Upvote/downvote system',
        'Trust score calculation',
        'Spam detection',
        'Quality control'
      ],
      color: 'from-red-500 to-pink-400',
      demo: 'Community votes → Trust scores → Reliable information',
    },
    {
      icon: History,
      title: 'Persistent Timeline',
      description: 'Immutable history of all interactions and reports for complete transparency.',
      details: [
        'Complete history tracking',
        'Immutable records',
        'Timeline visualization',
        'Export capabilities'
      ],
      color: 'from-indigo-500 to-purple-400',
      demo: 'All interactions → Permanent record → Full transparency',
    },
  ];

  const nextFeature = () => {
    setActiveFeature((prev) => (prev + 1) % features.length);
  };

  const prevFeature = () => {
    setActiveFeature((prev) => (prev - 1 + features.length) % features.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/3 via-purple-500/3 to-green-500/3"></div>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Core Features</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Powerful tools designed to transform how communities share information and build trust.
          </p>
        </div>

        {/* Feature Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Feature Details */}
          <div className="space-y-8">
            <Card variant="glass" className="p-8">
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${features[activeFeature].color} rounded-xl flex items-center justify-center mr-4`}>
                  {(() => {
                    const Icon = features[activeFeature].icon;
                    return <Icon className="w-8 h-8 text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{features[activeFeature].title}</h3>
                  <div className={`h-1 w-20 bg-gradient-to-r ${features[activeFeature].color} rounded-full mt-2`}></div>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                {features[activeFeature].description}
              </p>
              
              <div className="space-y-3 mb-6">
                {features[activeFeature].details.map((detail, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span className="text-gray-400">{detail}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-800/50 rounded-lg p-4 border border-white/10">
                <div className="text-sm text-gray-400 mb-2">Demo Flow:</div>
                <div className="text-cyan-400 font-mono text-sm">{features[activeFeature].demo}</div>
              </div>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={prevFeature}
                icon={<ChevronLeft className="w-5 h-5" />}
              >
                Previous
              </Button>
              
              <div className="flex space-x-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeFeature 
                        ? 'bg-blue-500 scale-125' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
              
              <Button
                variant="ghost"
                onClick={nextFeature}
                icon={<ChevronRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Next
              </Button>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  variant={index === activeFeature ? "glow" : "glass"}
                  className={`p-6 cursor-pointer transition-all duration-300 ${
                    index === activeFeature 
                      ? 'scale-105 border-blue-500/50' 
                      : 'hover:scale-105 hover:border-white/20'
                  }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.description.slice(0, 60)}...</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Feature Stats */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Built for Scale & Performance
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">&lt;1s</div>
              <div className="text-gray-300">Image Recognition</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <div className="text-gray-300">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">∞</div>
              <div className="text-gray-300">Scalable Storage</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-gray-300">Community Support</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default FeaturesSection;
