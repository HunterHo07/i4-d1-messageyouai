'use client';

import { AlertTriangle, MessageSquare, Search, Shield, Users, Zap } from 'lucide-react';
import Card from '@/components/ui/Card';

const ProblemSection = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: 'Scams Go Unreported',
      description: '80%+ of scam reports are lost in DMs, siloed forums, or never reported at all.',
      stat: '80%+',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: MessageSquare,
      title: 'Fragmented Information',
      description: 'Important civic information gets scattered across different platforms and apps.',
      stat: '7/10',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: Search,
      title: 'No Visual Search',
      description: 'No way to search reputation or history of unknown faces, plates, or places.',
      stat: '0',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Shield,
      title: 'Bad Actors Hide',
      description: 'Businesses with fake promos and shady practices are hard to flag at scale.',
      stat: '∞',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'No Community Tool',
      description: 'Most neighborhoods lack a shared, accessible civic reporting platform.',
      stat: '90%+',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Zap,
      title: 'Lost Connections',
      description: "Can't reach people or places without contacts, social handles, or knowing names.",
      stat: 'Daily',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #00D4FF 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #8B5CF6 2px, transparent 2px)`,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">The Problem</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Critical civic information is lost, scattered, and inaccessible when we need it most. 
            <span className="text-red-400 font-semibold"> Bad actors thrive</span> while 
            <span className="text-blue-400 font-semibold"> communities suffer</span> in silence.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Card 
                key={index} 
                variant="glass" 
                className="p-8 group hover:scale-105 transition-all duration-300 hover:border-white/30"
                tilt={true}
                glow={false}
              >
                {/* Icon and Stat */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className={`text-2xl font-bold bg-gradient-to-r ${problem.color} bg-clip-text text-transparent`}>
                    {problem.stat}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {problem.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {problem.description}
                </p>

                {/* Hover Effect Line */}
                <div className={`mt-6 h-1 bg-gradient-to-r ${problem.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
              </Card>
            );
          })}
        </div>

        {/* Impact Statement */}
        <Card variant="gradient" className="p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The Cost of Silence
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400 mb-2">$5.8B</div>
                <div className="text-gray-300">Lost to scams annually</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">84M+</div>
                <div className="text-gray-300">People seeking local info</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">400%</div>
                <div className="text-gray-300">Increase in online scams</div>
              </div>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Without a unified, visual-first platform for civic reporting, 
              <span className="text-red-400 font-semibold"> communities remain vulnerable</span> and 
              <span className="text-blue-400 font-semibold"> truth stays hidden</span>.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ProblemSection;
