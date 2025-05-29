'use client';

import { Calendar, Target, Rocket, Map } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import MatrixRain from '@/components/effects/MatrixRain';

const RoadmapHero = () => {
  const milestones = [
    {
      phase: 'MVP',
      status: 'Complete',
      date: 'Q1 2024',
      progress: 100,
      color: 'from-green-500 to-emerald-400'
    },
    {
      phase: 'Beta Launch',
      status: 'In Progress',
      date: 'Q2 2024',
      progress: 75,
      color: 'from-blue-500 to-cyan-400'
    },
    {
      phase: 'Public Launch',
      status: 'Planned',
      date: 'Q3 2024',
      progress: 25,
      color: 'from-purple-500 to-pink-500'
    },
    {
      phase: 'Scale & Expand',
      status: 'Future',
      date: 'Q4 2024+',
      progress: 0,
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
                <Map className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="block gradient-text mb-4">Development Roadmap</span>
              <span className="block text-white text-3xl md:text-4xl font-normal">
                Building the Future of Civic Engagement
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Our strategic roadmap to transform how communities share truth and build trust through 
              <span className="text-blue-400 font-semibold"> visual-first technology</span> and 
              <span className="text-green-400 font-semibold"> AI-powered civic infrastructure</span>.
            </p>
          </div>

          {/* Timeline Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {milestones.map((milestone, index) => (
              <Card 
                key={index} 
                variant="glass" 
                className="p-6 text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${milestone.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-gray-400 mb-1">{milestone.date}</div>
                  <h3 className="text-lg font-bold text-white">{milestone.phase}</h3>
                </div>
                
                <div className="mb-4">
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 bg-gradient-to-r ${milestone.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${milestone.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-400">{milestone.progress}% Complete</div>
                </div>
                
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  milestone.status === 'Complete' ? 'bg-green-500/20 text-green-400' :
                  milestone.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                  milestone.status === 'Planned' ? 'bg-purple-500/20 text-purple-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {milestone.status}
                </div>
              </Card>
            ))}
          </div>

          {/* Key Metrics */}
          <Card variant="glass" className="p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              2024 Goals & Metrics
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">100K</div>
                <div className="text-gray-400">Active Users</div>
                <div className="text-sm text-green-400 mt-1">Target by Q4</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">1M</div>
                <div className="text-gray-400">Entities Mapped</div>
                <div className="text-sm text-blue-400 mt-1">AI Recognition</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">25</div>
                <div className="text-gray-400">Cities Launched</div>
                <div className="text-sm text-purple-400 mt-1">Major Markets</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
                <div className="text-gray-400">Uptime SLA</div>
                <div className="text-sm text-orange-400 mt-1">Reliability</div>
              </div>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Our roadmap focuses on <span className="text-blue-400 font-semibold">user growth</span>, 
              <span className="text-green-400 font-semibold"> technology advancement</span>, and 
              <span className="text-purple-400 font-semibold"> market expansion</span> to build the world's 
              first visual-first civic platform.
            </p>
          </Card>

          {/* CTA Section */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              variant="primary"
              size="xl"
              icon={<Rocket className="w-6 h-6" />}
              className="group"
            >
              Join Our Journey
              <Calendar className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="xl"
              icon={<Target className="w-6 h-6" />}
            >
              View Milestones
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

export default RoadmapHero;
