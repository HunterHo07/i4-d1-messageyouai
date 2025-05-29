'use client';

import { useState } from 'react';
import { Search, MapPin, User, Building, Car, Filter, Star, AlertTriangle, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const SearchDemo = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const mockResults = {
    'sunset cafe': [
      {
        id: 1,
        type: 'business',
        name: 'Sunset Cafe',
        location: '123 Main St, Downtown',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop',
        reputation: 'mixed',
        score: 3.2,
        reports: 45,
        lastActivity: '2 hours ago',
        tags: ['restaurant', 'cafe', 'downtown'],
        summary: 'Popular cafe with mixed reviews. Recent reports about slow service but good food quality.'
      }
    ],
    'john smith': [
      {
        id: 2,
        type: 'person',
        name: 'John Smith',
        location: 'Downtown Area',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
        reputation: 'positive',
        score: 4.1,
        reports: 12,
        lastActivity: '1 day ago',
        tags: ['community', 'volunteer', 'helpful'],
        summary: 'Active community member known for organizing local events and helping neighbors.'
      }
    ],
    'abc-123': [
      {
        id: 3,
        type: 'vehicle',
        name: 'License Plate: ABC-123',
        location: 'Various locations',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop',
        reputation: 'negative',
        score: 2.1,
        reports: 8,
        lastActivity: '3 days ago',
        tags: ['parking', 'violations', 'reckless'],
        summary: 'Multiple reports of parking violations and reckless driving behavior.'
      }
    ]
  };

  const searchTypes = [
    { id: 'all', label: 'All', icon: Search },
    { id: 'person', label: 'People', icon: User },
    { id: 'business', label: 'Businesses', icon: Building },
    { id: 'vehicle', label: 'Vehicles', icon: Car },
    { id: 'location', label: 'Locations', icon: MapPin },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    setTimeout(() => {
      const query = searchQuery.toLowerCase();
      let results = [];
      
      Object.entries(mockResults).forEach(([key, value]) => {
        if (key.includes(query) || query.includes(key)) {
          results = [...results, ...value];
        }
      });
      
      if (searchType !== 'all') {
        results = results.filter(result => result.type === searchType);
      }
      
      setSearchResults(results);
      setIsSearching(false);
    }, 1500);
  };

  const getReputationColor = (reputation) => {
    switch (reputation) {
      case 'positive': return 'text-green-400';
      case 'negative': return 'text-red-400';
      case 'mixed': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getReputationIcon = (reputation) => {
    switch (reputation) {
      case 'positive': return CheckCircle;
      case 'negative': return AlertTriangle;
      case 'mixed': return Star;
      default: return Star;
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Level 4: Universal Search</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Search by image, text, location, or any combination to find relevant community information instantly.
          </p>
        </div>

        {/* Search Interface */}
        <Card variant="glass" className="p-8 mb-12">
          <div className="max-w-4xl mx-auto">
            {/* Search Types */}
            <div className="flex flex-wrap gap-2 mb-6">
              {searchTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSearchType(type.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      searchType === type.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{type.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="flex space-x-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search for people, places, businesses, or license plates..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={handleSearch}
                loading={isSearching}
                disabled={!searchQuery.trim()}
              >
                Search
              </Button>
            </div>

            {/* Quick Search Examples */}
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-400 text-sm">Try searching:</span>
              {['Sunset Cafe', 'John Smith', 'ABC-123', 'Downtown'].map((example) => (
                <button
                  key={example}
                  onClick={() => setSearchQuery(example)}
                  className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm hover:bg-gray-600 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Search Results */}
        {isSearching && (
          <Card variant="glass" className="p-12 text-center mb-12">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h3 className="text-xl font-bold text-white mb-2">Searching...</h3>
            <p className="text-gray-400">Scanning our database for relevant entities and reports</p>
          </Card>
        )}

        {searchResults.length > 0 && !isSearching && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">
                Search Results ({searchResults.length})
              </h3>
              <Button variant="ghost" size="sm" icon={<Filter className="w-4 h-4" />}>
                Filter Results
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {searchResults.map((result) => {
                const ReputationIcon = getReputationIcon(result.reputation);
                return (
                  <Card key={result.id} variant="glass" className="p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex space-x-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={result.image}
                          alt={result.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-lg font-bold text-white">{result.name}</h4>
                            <p className="text-gray-400 text-sm flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {result.location}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className={`flex items-center ${getReputationColor(result.reputation)}`}>
                              <ReputationIcon className="w-4 h-4 mr-1" />
                              <span className="font-semibold">{result.score}</span>
                            </div>
                            <div className="text-gray-400 text-xs capitalize">{result.reputation}</div>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                          {result.summary}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-4 text-xs text-gray-400">
                            <span>{result.reports} reports</span>
                            <span>{result.lastActivity}</span>
                          </div>
                          
                          <div className="flex space-x-1">
                            {result.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex space-x-3">
                        <Button variant="primary" size="sm" className="flex-1">
                          View Full Profile
                        </Button>
                        <Button variant="outline" size="sm">
                          Add Report
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {searchResults.length === 0 && !isSearching && searchQuery && (
          <Card variant="glass" className="p-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Results Found</h3>
            <p className="text-gray-400 mb-6">
              No entities found matching "{searchQuery}". Try a different search term or create a new entity.
            </p>
            <Button variant="primary" icon={<User className="w-4 h-4" />}>
              Create New Entity
            </Button>
          </Card>
        )}
      </div>
    </section>
  );
};

export default SearchDemo;
