'use client';

import { Users, Award, Target, Heart } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Alex Chen',
      role: 'CEO & Co-Founder',
      avatar: '👨‍💼',
      background: 'Former Google AI, Stanford CS',
      expertise: 'Computer Vision, Product Strategy',
      achievement: 'Led 3 successful AI startups'
    },
    {
      name: 'Sarah Kim',
      role: 'CTO & Co-Founder',
      avatar: '👩‍💻',
      background: 'Ex-Facebook, MIT PhD',
      expertise: 'Distributed Systems, Security',
      achievement: 'Built systems for 2B+ users'
    },
    {
      name: 'Marcus Johnson',
      role: 'Head of AI',
      avatar: '🧠',
      background: 'Former Tesla Autopilot',
      expertise: 'Machine Learning, Computer Vision',
      achievement: 'Published 50+ AI research papers'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Head of Design',
      avatar: '🎨',
      background: 'Ex-Apple, RISD MFA',
      expertise: 'UX Design, Human-Computer Interaction',
      achievement: 'Designed award-winning interfaces'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Truth First',
      description: 'We prioritize accuracy and transparency in everything we build.',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Our platform is built by and for the communities it serves.',
      color: 'from-green-500 to-emerald-400'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We set the highest standards for technology, design, and user experience.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Social Impact',
      description: 'Every feature we build aims to make communities safer and more connected.',
      color: 'from-red-500 to-pink-400'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Our Team</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            World-class team with proven track records at leading tech companies.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card key={index} variant="glass" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-6xl mb-4">{member.avatar}</div>
              
              <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
              <div className="text-blue-400 font-semibold mb-4">{member.role}</div>
              
              <div className="space-y-3 text-sm">
                <div className="text-gray-300">{member.background}</div>
                <div className="text-gray-400">{member.expertise}</div>
                <div className="text-green-400 font-semibold">{member.achievement}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Company Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-white mb-12">Our Values</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} variant="glass" className="p-6 text-center group hover:scale-105 transition-transform duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-3">{value.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Join Us CTA */}
        <Card variant="gradient" className="p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">Join Our Mission</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            We're looking for passionate individuals who want to build the future of civic engagement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button variant="primary" size="lg" icon={<Users className="w-5 h-5" />}>
              View Open Positions
            </Button>
            <Button variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TeamSection;
