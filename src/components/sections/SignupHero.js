'use client';

import { Users, Star, Zap, Shield } from 'lucide-react';
import Card from '@/components/ui/Card';
import MatrixRain from '@/components/effects/MatrixRain';

const SignupHero = () => {
  const benefits = [
    {
      icon: Star,
      title: 'Early Access',
      description: 'Be among the first to experience the platform',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Zap,
      title: 'Free Forever',
      description: 'Lifetime access to premium features',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Shield,
      title: 'Founder Status',
      description: 'Special recognition as a founding member',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Shape the Future',
      description: 'Direct input on features and development',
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
          {/* Early Access Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-full mb-8">
            <Star className="w-5 h-5 text-green-400 mr-2" />
            <span className="text-green-400 font-semibold">Limited Early Access • Join 10,000+ Members</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="block gradient-text mb-4">Join MessageYou</span>
            <span className="block text-white text-3xl md:text-4xl font-normal">
              Shape the Future of Civic Engagement
            </span>
          </h1>

          {/* Value Proposition */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Get exclusive early access to the world's first 
            <span className="text-blue-400 font-semibold"> visual-first civic platform</span>. 
            Join thousands of community leaders, activists, and engaged citizens building a more 
            <span className="text-green-400 font-semibold"> transparent future</span>.
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card 
                  key={index} 
                  variant="glass" 
                  className="p-6 text-center group hover:scale-105 transition-all duration-300"
                  tilt={true}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                </Card>
              );
            })}
          </div>

          {/* Social Proof */}
          <Card variant="glass" className="p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">10,000+</div>
                <div className="text-gray-400">Early Access Members</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">25</div>
                <div className="text-gray-400">Cities Represented</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">4.8/5</div>
                <div className="text-gray-400">Community Rating</div>
              </div>
            </div>
          </Card>

          {/* Urgency Message */}
          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-xl p-6 mb-8">
            <div className="text-center">
              <div className="text-xl font-bold text-white mb-2">⏰ Limited Time Offer</div>
              <div className="text-gray-300">Early access closes when we reach 15,000 members. Join now to secure your spot!</div>
            </div>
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

export default SignupHero;
