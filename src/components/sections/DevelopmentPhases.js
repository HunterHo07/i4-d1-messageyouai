'use client';

import { useState } from 'react';
import { CheckCircle, Clock, Calendar, Users, Zap, Globe, Shield, Brain, Rocket } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const DevelopmentPhases = () => {
  const [activePhase, setActivePhase] = useState(0);

  const phases = [
    {
      id: 'mvp',
      title: 'MVP Foundation',
      period: 'Q1 2024',
      status: 'Complete',
      progress: 100,
      color: 'from-green-500 to-emerald-400',
      icon: CheckCircle,
      description: 'Core platform development with essential features',
      achievements: [
        'Visual-first photo upload system',
        'AI entity recognition engine',
        'Community discussion threads',
        'Universal search functionality',
        'Responsive web application',
        'User authentication system'
      ],
      metrics: {
        'Features Built': '15+',
        'Code Quality': '95%',
        'Test Coverage': '85%',
        'Performance Score': '92/100'
      }
    },
    {
      id: 'beta',
      title: 'Beta Launch',
      period: 'Q2 2024',
      status: 'In Progress',
      progress: 75,
      color: 'from-blue-500 to-cyan-400',
      icon: Clock,
      description: 'Limited release with select communities and feedback integration',
      achievements: [
        'Mobile app development (iOS/Android)',
        'Advanced AI training with real data',
        'Community moderation tools',
        'Business verification system',
        'API development for integrations',
        'Enhanced security features'
      ],
      metrics: {
        'Beta Users': '1,000+',
        'Cities': '5',
        'Entities Mapped': '10K+',
        'User Satisfaction': '4.2/5'
      }
    },
    {
      id: 'public',
      title: 'Public Launch',
      period: 'Q3 2024',
      status: 'Planned',
      progress: 25,
      color: 'from-purple-500 to-pink-500',
      icon: Rocket,
      description: 'Full public release with marketing campaign and user acquisition',
      achievements: [
        'Public app store launch',
        'Marketing and PR campaign',
        'Partnership integrations',
        'Advanced analytics dashboard',
        'Multi-language support',
        'Enterprise features'
      ],
      metrics: {
        'Target Users': '50K+',
        'Cities': '15',
        'Entities Mapped': '500K+',
        'Revenue Goal': '$100K MRR'
      }
    },
    {
      id: 'scale',
      title: 'Scale & Expand',
      period: 'Q4 2024+',
      status: 'Future',
      progress: 0,
      color: 'from-orange-500 to-red-500',
      icon: Globe,
      description: 'International expansion and advanced feature development',
      achievements: [
        'International market expansion',
        'Advanced AI capabilities',
        'Government partnerships',
        'Enterprise solutions',
        'API marketplace',
        'Next-gen features'
      ],
      metrics: {
        'Target Users': '1M+',
        'Countries': '10+',
        'Entities Mapped': '10M+',
        'Revenue Goal': '$1M+ MRR'
      }
    }
  ];

  const currentPhase = phases[activePhase];
  const PhaseIcon = currentPhase.icon;

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Development Phases</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Strategic phases designed to build, test, and scale the world's first visual-first civic platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Phase Selector */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {phases.map((phase, index) => {
                const Icon = phase.icon;
                return (
                  <Card
                    key={phase.id}
                    variant={activePhase === index ? "glow" : "glass"}
                    className={`p-6 cursor-pointer transition-all duration-300 ${
                      activePhase === index 
                        ? 'scale-105 border-blue-500/50' 
                        : 'hover:scale-105 hover:border-white/20'
                    }`}
                    onClick={() => setActivePhase(index)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${phase.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-white">{phase.title}</h3>
                          <span className="text-xs text-gray-400">{phase.period}</span>
                        </div>
                        
                        <div className="w-full bg-gray-700 rounded-full h-1.5 mb-2">
                          <div 
                            className={`h-1.5 bg-gradient-to-r ${phase.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${phase.progress}%` }}
                          ></div>
                        </div>
                        
                        <div className={`text-xs font-semibold ${
                          phase.status === 'Complete' ? 'text-green-400' :
                          phase.status === 'In Progress' ? 'text-blue-400' :
                          phase.status === 'Planned' ? 'text-purple-400' :
                          'text-gray-400'
                        }`}>
                          {phase.status} • {phase.progress}%
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Phase Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Phase Overview */}
            <Card variant="glass" className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${currentPhase.color} rounded-xl flex items-center justify-center`}>
                  <PhaseIcon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{currentPhase.title}</h3>
                  <div className="text-gray-400">{currentPhase.period} • {currentPhase.status}</div>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                {currentPhase.description}
              </p>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                <div 
                  className={`h-3 bg-gradient-to-r ${currentPhase.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${currentPhase.progress}%` }}
                ></div>
              </div>
              
              <div className="text-center text-gray-400">
                {currentPhase.progress}% Complete
              </div>
            </Card>

            {/* Achievements */}
            <Card variant="glass" className="p-8">
              <h4 className="text-xl font-bold text-white mb-6">Key Achievements</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentPhase.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      currentPhase.status === 'Complete' ? 'bg-green-400' :
                      currentPhase.status === 'In Progress' ? 'bg-blue-400' :
                      'bg-gray-500'
                    }`}></div>
                    <span className="text-gray-300">{achievement}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Metrics */}
            <Card variant="gradient" className="p-8">
              <h4 className="text-xl font-bold text-white mb-6 text-center">Phase Metrics</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Object.entries(currentPhase.metrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold gradient-text mb-1">{value}</div>
                    <div className="text-gray-300 text-sm">{key}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Next Steps */}
        <Card variant="glass" className="p-12 mt-16 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">What's Next?</h3>
          
          {activePhase < phases.length - 1 ? (
            <div>
              <p className="text-xl text-gray-300 mb-8">
                Next up: <span className="text-blue-400 font-semibold">{phases[activePhase + 1].title}</span> 
                {' '}in <span className="text-green-400 font-semibold">{phases[activePhase + 1].period}</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  onClick={() => setActivePhase(activePhase + 1)}
                  icon={<Calendar className="w-5 h-5" />}
                >
                  View Next Phase
                </Button>
                <Button variant="outline" icon={<Users className="w-5 h-5" />}>
                  Join Beta Program
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xl text-gray-300 mb-8">
                Ready to be part of the future of civic engagement?
              </p>
              
              <Button variant="primary" size="lg" icon={<Globe className="w-5 h-5" />}>
                Get Early Access
              </Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default DevelopmentPhases;
