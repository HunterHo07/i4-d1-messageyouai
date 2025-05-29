'use client';

import { useState, useEffect } from 'react';
import { Camera, Zap, ArrowRight, Play, Users, Shield, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import MatrixRain from '@/components/effects/MatrixRain';

const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const phrases = [
    'Snap. Post. Expose. Remember.',
    'Truth has a place now.',
    'Your lens. Our memory.',
    'See something? Say it publicly.',
  ];

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentPhrase.length) {
          setTypedText(currentPhrase.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, currentPhraseIndex, isDeleting, phrases]);

  const stats = [
    { icon: Users, value: '2.1B+', label: 'Urban Residents' },
    { icon: Shield, value: '80%+', label: 'Scams Unreported' },
    { icon: Sparkles, value: '7/10', label: 'Want Reputation Check' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain opacity={0.05} speed={1.5} density={0.6} />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/90 to-gray-800/80"></div>
      
      {/* Floating Particles */}
      {isClient && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
            <span className="block gradient-text mb-4">MessageYou</span>
            <span className="block text-white text-3xl md:text-4xl lg:text-5xl font-normal">
              Visual-First Civic Platform
            </span>
          </h1>

          {/* Typing Animation */}
          <div className="h-16 mb-8 flex items-center justify-center">
            <p className="text-xl md:text-2xl text-cyan-400 font-mono">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Snap a photo to start or join a topic. AI maps images to real-world entities for 
            <span className="text-blue-400 font-semibold"> public discussion</span>, 
            <span className="text-green-400 font-semibold"> community reports</span>, and 
            <span className="text-purple-400 font-semibold"> civic history</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button
              variant="primary"
              size="xl"
              icon={<Camera className="w-6 h-6" />}
              className="group"
            >
              Try Live Demo
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="xl"
              icon={<Play className="w-6 h-6" />}
            >
              Watch Video
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} variant="glass" className="p-6 text-center group hover:scale-105 transition-transform duration-300">
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </Card>
              );
            })}
          </div>

          {/* How It Works - Improved Design */}
          <Card variant="glass" className="p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center animate-pulse-slow">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
                    <Zap className="w-4 h-4 text-gray-900" />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">How It Works</h3>
              <p className="text-gray-400">Three simple steps to transform civic engagement</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Camera className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    1
                  </div>
                  {/* Connection Line */}
                  <div className="hidden md:block absolute top-10 left-full w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  Snap Photo
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Point your camera at any person, place, or object to instantly start your search
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    2
                  </div>
                  {/* Connection Line */}
                  <div className="hidden md:block absolute top-10 left-full w-8 h-0.5 bg-gradient-to-r from-purple-500 to-green-500"></div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  AI Maps
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Advanced AI instantly identifies and links your photo to real-world entities
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-400 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    3
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                  Join Discussion
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  Post reports, reply to others, and vote on public topics to build community trust
                </p>
              </div>
            </div>

            {/* Demo Flow Visualization */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="bg-gray-800/50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <span className="text-cyan-400 font-mono text-sm">Live Demo Flow</span>
                </div>
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <span className="text-blue-400">📸 Photo Upload</span>
                  <span className="text-gray-500">→</span>
                  <span className="text-purple-400">🧠 AI Processing</span>
                  <span className="text-gray-500">→</span>
                  <span className="text-green-400">💬 Community Discussion</span>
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

export default HeroSection;
