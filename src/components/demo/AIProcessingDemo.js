'use client';

import { useState, useEffect } from 'react';
import { Brain, Zap, Target, MapPin, User, Building, Car, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const AIProcessingDemo = () => {
  const [processingStep, setProcessingStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectedEntities, setDetectedEntities] = useState([]);

  const processingSteps = [
    {
      title: 'Image Analysis',
      description: 'Scanning image for recognizable features',
      icon: Brain,
      color: 'from-blue-500 to-cyan-400',
    },
    {
      title: 'Object Detection',
      description: 'Identifying people, places, and objects',
      icon: Target,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Entity Mapping',
      description: 'Linking detected elements to database',
      icon: MapPin,
      color: 'from-green-500 to-emerald-400',
    },
    {
      title: 'Context Analysis',
      description: 'Understanding relationships and context',
      icon: Zap,
      color: 'from-orange-500 to-yellow-400',
    },
  ];

  const mockEntities = [
    {
      type: 'person',
      name: 'John Smith',
      confidence: 94,
      icon: User,
      color: 'blue',
      details: {
        reports: 12,
        reputation: 'Positive',
        lastSeen: '2 days ago',
        location: 'Downtown Area'
      }
    },
    {
      type: 'business',
      name: 'Sunset Cafe',
      confidence: 98,
      icon: Building,
      color: 'green',
      details: {
        reports: 45,
        reputation: 'Mixed',
        rating: 3.2,
        category: 'Restaurant'
      }
    },
    {
      type: 'vehicle',
      name: 'License: ABC-123',
      confidence: 87,
      icon: Car,
      color: 'purple',
      details: {
        reports: 3,
        reputation: 'Negative',
        violations: 2,
        lastReported: '1 week ago'
      }
    }
  ];

  const startProcessing = () => {
    setIsProcessing(true);
    setProcessingStep(0);
    setDetectedEntities([]);
    
    // Simulate processing steps
    const stepInterval = setInterval(() => {
      setProcessingStep(prev => {
        if (prev >= processingSteps.length - 1) {
          clearInterval(stepInterval);
          setIsProcessing(false);
          setDetectedEntities(mockEntities);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Level 2: AI Processing</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Watch our advanced AI analyze images and map them to real-world entities in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Processing Visualization */}
          <div className="space-y-8">
            <Card variant="glass" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Brain className="w-6 h-6 mr-3 text-purple-400" />
                AI Processing Pipeline
              </h3>
              
              {/* Processing Steps */}
              <div className="space-y-6">
                {processingSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = isProcessing && index === processingStep;
                  const isComplete = !isProcessing && detectedEntities.length > 0;
                  const isPending = isProcessing && index > processingStep;
                  
                  return (
                    <div
                      key={index}
                      className={`flex items-center p-4 rounded-lg transition-all duration-500 ${
                        isActive 
                          ? 'bg-blue-500/20 border border-blue-500/50' 
                          : isComplete
                          ? 'bg-green-500/10 border border-green-500/30'
                          : 'bg-gray-800/50 border border-gray-700'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                        isActive 
                          ? `bg-gradient-to-br ${step.color} animate-pulse` 
                          : isComplete
                          ? 'bg-green-500'
                          : 'bg-gray-700'
                      }`}>
                        {isComplete ? (
                          <CheckCircle className="w-6 h-6 text-white" />
                        ) : (
                          <Icon className={`w-6 h-6 text-white ${isActive ? 'animate-pulse' : ''}`} />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={`font-semibold ${
                          isActive ? 'text-blue-400' : isComplete ? 'text-green-400' : 'text-white'
                        }`}>
                          {step.title}
                        </h4>
                        <p className="text-gray-400 text-sm">{step.description}</p>
                      </div>
                      
                      {isActive && (
                        <div className="ml-4">
                          <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {!isProcessing && detectedEntities.length === 0 && (
                <div className="mt-8 text-center">
                  <Button
                    variant="primary"
                    onClick={startProcessing}
                    icon={<Zap className="w-5 h-5" />}
                    size="lg"
                  >
                    Start AI Processing Demo
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Results Display */}
          <div className="space-y-8">
            {detectedEntities.length > 0 && (
              <Card variant="glass" className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Detected Entities
                </h3>
                
                <div className="space-y-4">
                  {detectedEntities.map((entity, index) => {
                    const Icon = entity.icon;
                    return (
                      <Card key={index} variant="gradient" className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center">
                            <div className={`w-12 h-12 bg-${entity.color}-500 rounded-lg flex items-center justify-center mr-4`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-white">{entity.name}</h4>
                              <p className="text-gray-400 text-sm capitalize">{entity.type}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-400">{entity.confidence}%</div>
                            <div className="text-gray-400 text-sm">Confidence</div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          {Object.entries(entity.details).map(([key, value]) => (
                            <div key={key}>
                              <div className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                              <div className="text-white font-semibold">{value}</div>
                            </div>
                          ))}
                        </div>
                      </Card>
                    );
                  })}
                </div>
                
                <div className="mt-8 flex space-x-4">
                  <Button
                    variant="primary"
                    onClick={() => {/* Navigate to discussion demo */}}
                  >
                    View Community Reports
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setDetectedEntities([]);
                      setProcessingStep(0);
                    }}
                  >
                    Process New Image
                  </Button>
                </div>
              </Card>
            )}
            
            {isProcessing && (
              <Card variant="glass" className="p-8 text-center">
                <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Processing Image...
                </h3>
                <p className="text-gray-400">
                  {processingSteps[processingStep]?.description}
                </p>
              </Card>
            )}
            
            {!isProcessing && detectedEntities.length === 0 && (
              <Card variant="glass" className="p-8 text-center">
                <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  AI Ready
                </h3>
                <p className="text-gray-400">
                  Click "Start AI Processing Demo" to see our advanced entity recognition in action.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIProcessingDemo;
