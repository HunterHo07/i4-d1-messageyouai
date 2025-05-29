'use client';

import { Brain, Database, Shield, Zap, Globe, Smartphone } from 'lucide-react';
import Card from '@/components/ui/Card';

const TechnicalMilestones = () => {
  const milestones = [
    {
      icon: Brain,
      title: 'AI Recognition Engine',
      status: 'Complete',
      date: 'Q1 2024',
      description: 'Advanced computer vision for real-time entity recognition',
      achievements: ['99.2% accuracy rate', 'Sub-second processing', 'Multi-object detection'],
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Database,
      title: 'Scalable Infrastructure',
      status: 'Complete',
      date: 'Q1 2024',
      description: 'Cloud-native architecture for global scale',
      achievements: ['Auto-scaling servers', '99.9% uptime SLA', 'Global CDN'],
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      status: 'In Progress',
      date: 'Q2 2024',
      description: 'Native iOS and Android applications',
      achievements: ['React Native framework', 'Offline capabilities', 'Push notifications'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      status: 'Ongoing',
      date: 'Q2 2024',
      description: 'Enterprise-grade security and privacy protection',
      achievements: ['End-to-end encryption', 'GDPR compliance', 'Zero-knowledge architecture'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Technical Milestones</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Key technical achievements and upcoming developments in our platform.
          </p>
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <Card key={index} variant="glass" className="p-8 group hover:scale-105 transition-transform duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${milestone.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{milestone.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        milestone.status === 'Complete' ? 'bg-green-500/20 text-green-400' :
                        milestone.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {milestone.status}
                      </span>
                    </div>
                    
                    <div className="text-gray-400 text-sm mb-4">{milestone.date}</div>
                    <p className="text-gray-300 mb-4 leading-relaxed">{milestone.description}</p>
                    
                    <ul className="space-y-2">
                      {milestone.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-center text-gray-300 text-sm">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Technical Stats */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Technical Performance</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.2%</div>
              <div className="text-gray-300">AI Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">&lt;1s</div>
              <div className="text-gray-300">Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">256-bit</div>
              <div className="text-gray-300">Encryption</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TechnicalMilestones;
