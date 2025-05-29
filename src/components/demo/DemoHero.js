'use client';

import { useState } from 'react';
import { Camera, Play, Zap, Users, Shield, Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import MatrixRain from '@/components/effects/MatrixRain';

const DemoHero = () => {
  const [activeDemo, setActiveDemo] = useState('upload');

  const demoLevels = [
    {
      id: 'upload',
      title: 'Photo Upload',
      description: 'Experience our instant photo recognition',
      icon: Camera,
      color: 'from-blue-500 to-cyan-400',
      level: 1,
    },
    {
      id: 'ai',
      title: 'AI Processing',
      description: 'Watch AI map your photo to entities',
      icon: Zap,
      color: 'from-purple-500 to-pink-500',
      level: 2,
    },
    {
      id: 'discussion',
      title: 'Community Discussion',
      description: 'Join public conversations and voting',
      icon: Users,
      color: 'from-green-500 to-emerald-400',
      level: 3,
    },
    {
      id: 'search',
      title: 'Universal Search',
      description: 'Search by image, text, or location',
      icon: Search,
      color: 'from-orange-500 to-yellow-400',
      level: 4,
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain opacity={0.03} speed={2} density={0.4} />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-800/90"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="block gradient-text mb-4">Live Demo</span>
            <span className="block text-white text-3xl md:text-4xl font-normal">
              Experience MessageYou in Action
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Explore our interactive demo with real-world scenarios. 
            <span className="text-blue-400 font-semibold"> Upload photos</span>, 
            <span className="text-purple-400 font-semibold"> see AI processing</span>, and 
            <span className="text-green-400 font-semibold"> join discussions</span>.
          </p>

          {/* Demo Level Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {demoLevels.map((demo) => {
              const Icon = demo.icon;
              return (
                <Card
                  key={demo.id}
                  variant={activeDemo === demo.id ? "glow" : "glass"}
                  className={`p-6 cursor-pointer transition-all duration-300 ${
                    activeDemo === demo.id 
                      ? 'scale-105 border-blue-500/50' 
                      : 'hover:scale-105 hover:border-white/20'
                  }`}
                  onClick={() => setActiveDemo(demo.id)}
                >
                  <div className="relative mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${demo.color} rounded-xl flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-900 font-bold text-sm">
                      {demo.level}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2">{demo.title}</h3>
                  <p className="text-gray-400 text-sm">{demo.description}</p>
                  
                  {activeDemo === demo.id && (
                    <div className={`mt-4 h-1 bg-gradient-to-r ${demo.color} rounded-full animate-pulse`}></div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Start Demo Button */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button
              variant="primary"
              size="xl"
              icon={<Play className="w-6 h-6" />}
              className="group"
            >
              Start Interactive Demo
              <Zap className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="xl"
              icon={<Shield className="w-6 h-6" />}
            >
              View Safety Features
            </Button>
          </div>

          {/* Demo Stats */}
          <Card variant="glass" className="p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6">Demo Highlights</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">10+</div>
                <div className="text-gray-400">Interactive Scenarios</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">Real-time</div>
                <div className="text-gray-400">AI Processing</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">100%</div>
                <div className="text-gray-400">Functional Demo</div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="bg-gray-800/50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="text-cyan-400 font-mono text-sm">Current Demo Level: {demoLevels.find(d => d.id === activeDemo)?.level}</span>
                </div>
                <div className="text-center">
                  <span className="text-white font-semibold">{demoLevels.find(d => d.id === activeDemo)?.title}</span>
                  <span className="text-gray-400 ml-2">- {demoLevels.find(d => d.id === activeDemo)?.description}</span>
                </div>
              </div>
            </div>
          </Card>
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

export default DemoHero;
