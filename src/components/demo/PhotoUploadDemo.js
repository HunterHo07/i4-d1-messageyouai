'use client';

import { useState, useRef } from 'react';
import { Camera, Upload, Image, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const PhotoUploadDemo = () => {
  const [uploadState, setUploadState] = useState('idle'); // idle, uploading, processing, complete
  const [selectedImage, setSelectedImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const demoImages = [
    {
      id: 1,
      name: 'Restaurant Storefront',
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      type: 'Business',
      description: 'Local restaurant with mixed reviews'
    },
    {
      id: 2,
      name: 'Person at Event',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      type: 'Person',
      description: 'Community member at public event'
    },
    {
      id: 3,
      name: 'License Plate',
      url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
      type: 'Vehicle',
      description: 'Vehicle with parking violations'
    },
    {
      id: 4,
      name: 'Public Space',
      url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      type: 'Location',
      description: 'Park with safety concerns'
    }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileUpload = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage({
          url: e.target.result,
          name: file.name,
          type: 'Uploaded',
          description: 'Your uploaded image'
        });
        simulateUpload();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDemoImageSelect = (image) => {
    setSelectedImage(image);
    simulateUpload();
  };

  const simulateUpload = () => {
    setUploadState('uploading');
    
    setTimeout(() => {
      setUploadState('processing');
    }, 1500);
    
    setTimeout(() => {
      setUploadState('complete');
    }, 3000);
  };

  const resetDemo = () => {
    setUploadState('idle');
    setSelectedImage(null);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Level 1: Photo Upload</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Experience our instant photo recognition technology. Upload any image or try our demo scenarios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upload Interface */}
          <div className="space-y-8">
            <Card variant="glass" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Camera className="w-6 h-6 mr-3 text-blue-400" />
                Upload Your Photo
              </h3>
              
              {/* Drag & Drop Area */}
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-500/10' 
                    : 'border-gray-600 hover:border-gray-500'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center">
                  <Upload className="w-16 h-16 text-gray-400 mb-4" />
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Drop your image here
                  </h4>
                  <p className="text-gray-400 mb-6">
                    or click to browse files
                  </p>
                  
                  <Button
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    icon={<Image className="w-5 h-5" />}
                  >
                    Choose File
                  </Button>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                    className="hidden"
                  />
                </div>
              </div>
            </Card>

            {/* Demo Images */}
            <Card variant="glass" className="p-8">
              <h3 className="text-xl font-bold text-white mb-6">
                Or Try Demo Scenarios
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {demoImages.map((image) => (
                  <div
                    key={image.id}
                    className="relative group cursor-pointer"
                    onClick={() => handleDemoImageSelect(image)}
                  >
                    <div className="aspect-video rounded-lg overflow-hidden">
                      <img
                        src={image.url}
                        alt={image.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="text-white font-semibold text-sm">{image.name}</div>
                      <div className="text-gray-300 text-xs">{image.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Processing Display */}
          <div className="space-y-8">
            {selectedImage && (
              <Card variant="glass" className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Processing Status
                </h3>
                
                {/* Selected Image */}
                <div className="aspect-video rounded-lg overflow-hidden mb-6">
                  <img
                    src={selectedImage.url}
                    alt={selectedImage.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Image: {selectedImage.name}</span>
                    <span className="text-blue-400">{selectedImage.type}</span>
                  </div>
                  
                  {/* Progress Steps */}
                  <div className="space-y-3">
                    <div className={`flex items-center ${uploadState !== 'idle' ? 'text-green-400' : 'text-gray-500'}`}>
                      <CheckCircle className="w-5 h-5 mr-3" />
                      <span>Image uploaded successfully</span>
                    </div>
                    
                    <div className={`flex items-center ${uploadState === 'processing' || uploadState === 'complete' ? 'text-blue-400' : 'text-gray-500'}`}>
                      <Zap className={`w-5 h-5 mr-3 ${uploadState === 'processing' ? 'animate-pulse' : ''}`} />
                      <span>AI processing image...</span>
                    </div>
                    
                    <div className={`flex items-center ${uploadState === 'complete' ? 'text-green-400' : 'text-gray-500'}`}>
                      <CheckCircle className="w-5 h-5 mr-3" />
                      <span>Entity mapping complete</span>
                    </div>
                  </div>
                  
                  {uploadState === 'complete' && (
                    <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex items-center text-green-400 mb-2">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        <span className="font-semibold">Recognition Complete!</span>
                      </div>
                      <p className="text-gray-300 text-sm">
                        {selectedImage.description}
                      </p>
                    </div>
                  )}
                  
                  {uploadState === 'complete' && (
                    <div className="flex space-x-4 mt-6">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {/* Navigate to next demo */}}
                      >
                        Continue to AI Processing
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetDemo}
                      >
                        Try Another Image
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            )}
            
            {!selectedImage && (
              <Card variant="glass" className="p-8 text-center">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Ready to Start
                </h3>
                <p className="text-gray-400">
                  Upload an image or select a demo scenario to begin the recognition process.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoUploadDemo;
