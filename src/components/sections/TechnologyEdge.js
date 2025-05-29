'use client';

import { Cpu, Database, Shield, Zap, Globe, Lock } from 'lucide-react';
import Card from '@/components/ui/Card';

const TechnologyEdge = () => {
  const techStack = [
    {
      icon: Cpu,
      title: 'Advanced Computer Vision',
      description: 'Proprietary AI models for real-time image recognition and entity mapping',
      features: ['Multi-object detection', 'Facial recognition', 'License plate reading', 'Scene understanding'],
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Database,
      title: 'Scalable Infrastructure',
      description: 'Cloud-native architecture designed for global scale and real-time performance',
      features: ['Auto-scaling servers', 'Global CDN', 'Real-time sync', '99.9% uptime'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'End-to-end encryption and privacy-first design protecting user data',
      features: ['Zero-knowledge architecture', 'Encrypted storage', 'Anonymous posting', 'GDPR compliant'],
      color: 'from-green-500 to-emerald-400'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Technology Edge</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Cutting-edge technology stack built for scale, security, and performance.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <Card key={index} variant="glass" className="p-8 h-full">
                <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{tech.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{tech.description}</p>
                
                <ul className="space-y-2">
                  {tech.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Performance Metrics */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Performance Metrics</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">&lt;1s</div>
              <div className="text-gray-300">Image Recognition</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <div className="text-gray-300">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">256-bit</div>
              <div className="text-gray-300">Encryption</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">∞</div>
              <div className="text-gray-300">Scalability</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TechnologyEdge;
