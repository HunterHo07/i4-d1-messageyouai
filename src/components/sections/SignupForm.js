'use client';

import { useState } from 'react';
import { Mail, User, MapPin, Send, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    interests: []
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const interests = [
    'Community Safety', 'Local Business', 'Government Transparency', 
    'Neighborhood Watch', 'Civic Activism', 'Social Justice'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card variant="glass" className="p-12">
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to MessageYou!</h2>
            <p className="text-xl text-gray-300 mb-8">
              You're now part of our exclusive early access community. We'll notify you as soon as the platform launches.
            </p>
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
              <p className="text-green-400 font-semibold">
                Check your email for next steps and exclusive updates!
              </p>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Get Early Access</h2>
          <p className="text-xl text-gray-300">Join the waitlist and be among the first to experience MessageYou</p>
        </div>

        <Card variant="glass" className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-white font-semibold mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-white font-semibold mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            {/* Location Field */}
            <div>
              <label className="block text-white font-semibold mb-2">Location (City, State)</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., San Francisco, CA"
                />
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-white font-semibold mb-4">Areas of Interest (Select all that apply)</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interests.map((interest) => (
                  <label key={interest} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({...formData, interests: [...formData.interests, interest]});
                        } else {
                          setFormData({...formData, interests: formData.interests.filter(i => i !== interest)});
                        }
                      }}
                    />
                    <div className={`px-4 py-2 rounded-lg border transition-all duration-300 text-center ${
                      formData.interests.includes(interest)
                        ? 'bg-blue-500 border-blue-500 text-white'
                        : 'bg-gray-800 border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}>
                      <span className="text-sm">{interest}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              icon={<Send className="w-5 h-5" />}
            >
              Join Early Access
            </Button>

            {/* Privacy Notice */}
            <p className="text-gray-400 text-sm text-center">
              By signing up, you agree to our Terms of Service and Privacy Policy. 
              We'll only send you important updates about MessageYou.
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default SignupForm;
