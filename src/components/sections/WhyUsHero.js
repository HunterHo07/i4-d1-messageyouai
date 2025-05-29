'use client';

import { Shield, Zap, Users, Target, Award, Rocket } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import MatrixRain from '@/components/effects/MatrixRain';

const WhyUsHero = () => {
  const advantages = [
    {
      icon: Target,
      title: 'First-Mover Advantage',
      description: 'No direct competitors in visual-first civic platform space',
      stat: '#1',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Zap,
      title: 'Proprietary AI',
      description: 'Advanced computer vision and entity mapping technology',
      stat: '99.2%',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Network Effects',
      description: 'More users create exponentially more value',
      stat: '∞',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'Built-in verification and community moderation',
      stat: '100%',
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
          {/* Main Headline */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                <Award className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="block gradient-text mb-4">Why MessageYou?</span>
              <span className="block text-white text-3xl md:text-4xl font-normal">
                The Future of Civic Engagement
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              We're not just building another social platform. We're creating the 
              <span className="text-blue-400 font-semibold"> first visual-first civic infrastructure</span> that 
              <span className="text-green-400 font-semibold"> transforms how communities share truth</span> and 
              <span className="text-purple-400 font-semibold"> build trust</span>.
            </p>
          </div>

          {/* Key Advantages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <Card 
                  key={index} 
                  variant="glass" 
                  className="p-8 text-center group hover:scale-105 transition-all duration-300"
                  tilt={true}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${advantage.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className={`text-4xl font-bold bg-gradient-to-r ${advantage.color} bg-clip-text text-transparent mb-3`}>
                    {advantage.stat}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                    {advantage.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {advantage.description}
                  </p>

                  <div className={`mt-6 h-1 bg-gradient-to-r ${advantage.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
                </Card>
              );
            })}
          </div>

          {/* Mission Statement */}
          <Card variant="glass" className="p-12 mb-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                Our Mission
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-5xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-white mb-2">Empower Truth</h3>
                  <p className="text-gray-400">Give every citizen a voice to share real experiences and expose important information.</p>
                </div>
                
                <div className="text-center">
                  <div className="text-5xl mb-4">🛡️</div>
                  <h3 className="text-xl font-bold text-white mb-2">Protect Communities</h3>
                  <p className="text-gray-400">Create early warning systems that help people avoid scams, dangers, and bad actors.</p>
                </div>
                
                <div className="text-center">
                  <div className="text-5xl mb-4">🌟</div>
                  <h3 className="text-xl font-bold text-white mb-2">Build Trust</h3>
                  <p className="text-gray-400">Foster transparent, accountable communities where good actions are recognized and remembered.</p>
                </div>
              </div>
              
              <blockquote className="text-2xl text-gray-300 italic leading-relaxed border-l-4 border-blue-500 pl-6">
                "In a world where truth gets lost in noise, MessageYou creates a permanent, 
                visual memory that ensures <span className="text-blue-400 font-semibold">good actions shine</span> and 
                <span className="text-red-400 font-semibold">bad actors can't hide</span>."
              </blockquote>
            </div>
          </Card>

          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              variant="primary"
              size="xl"
              icon={<Rocket className="w-6 h-6" />}
              className="group"
            >
              Join Our Mission
              <Zap className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="xl"
              icon={<Users className="w-6 h-6" />}
            >
              Meet Our Team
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

export default WhyUsHero;
