'use client';

import { useState } from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, Flag, Shield, User, Clock, Send } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const DiscussionDemo = () => {
  const [activeThread, setActiveThread] = useState('restaurant');
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState({
    restaurant: [
      {
        id: 1,
        user: 'CommunityMember_42',
        avatar: '👤',
        time: '2 hours ago',
        content: 'Just ate here yesterday. Food was great but service was really slow. Waited 45 minutes for our order.',
        votes: { up: 12, down: 2 },
        tags: ['review', 'service'],
        verified: true
      },
      {
        id: 2,
        user: 'LocalFoodie',
        avatar: '🍕',
        time: '5 hours ago',
        content: 'I\'ve been coming here for months. Usually excellent, but they seem understaffed lately.',
        votes: { up: 8, down: 1 },
        tags: ['review', 'positive'],
        verified: false
      },
      {
        id: 3,
        user: 'SafetyFirst_99',
        avatar: '🛡️',
        time: '1 day ago',
        content: 'WARNING: Saw them not following proper food safety protocols. Health department should check this place.',
        votes: { up: 15, down: 3 },
        tags: ['safety', 'warning'],
        verified: true
      }
    ]
  });

  const threads = [
    {
      id: 'restaurant',
      title: 'Sunset Cafe Discussion',
      type: 'Business',
      icon: '🏪',
      participants: 23,
      reports: 45,
      lastActivity: '2 hours ago'
    },
    {
      id: 'person',
      title: 'John Smith Reports',
      type: 'Person',
      icon: '👤',
      participants: 8,
      reports: 12,
      lastActivity: '1 day ago'
    },
    {
      id: 'vehicle',
      title: 'License ABC-123',
      type: 'Vehicle',
      icon: '🚗',
      participants: 5,
      reports: 3,
      lastActivity: '3 days ago'
    }
  ];

  const handleVote = (commentId, voteType) => {
    setComments(prev => ({
      ...prev,
      [activeThread]: prev[activeThread].map(comment => 
        comment.id === commentId 
          ? {
              ...comment,
              votes: {
                ...comment.votes,
                [voteType]: comment.votes[voteType] + 1
              }
            }
          : comment
      )
    }));
  };

  const handleSubmitComment = () => {
    if (!newComment.trim()) return;
    
    const newCommentObj = {
      id: Date.now(),
      user: 'You',
      avatar: '🆕',
      time: 'Just now',
      content: newComment,
      votes: { up: 0, down: 0 },
      tags: ['new'],
      verified: false
    };
    
    setComments(prev => ({
      ...prev,
      [activeThread]: [newCommentObj, ...prev[activeThread]]
    }));
    
    setNewComment('');
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Level 3: Community Discussion</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Join public conversations, vote on reports, and help build community trust through transparent dialogue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Thread Selector */}
          <div className="lg:col-span-1">
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-blue-400" />
                Active Discussions
              </h3>
              
              <div className="space-y-4">
                {threads.map((thread) => (
                  <div
                    key={thread.id}
                    className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                      activeThread === thread.id 
                        ? 'bg-blue-500/20 border border-blue-500/50' 
                        : 'bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700'
                    }`}
                    onClick={() => setActiveThread(thread.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{thread.icon}</span>
                        <div>
                          <h4 className="font-semibold text-white text-sm">{thread.title}</h4>
                          <p className="text-gray-400 text-xs">{thread.type}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                      <div>{thread.participants} participants</div>
                      <div>{thread.reports} reports</div>
                      <div className="col-span-2">{thread.lastActivity}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Discussion Thread */}
          <div className="lg:col-span-2 space-y-6">
            {/* Thread Header */}
            <Card variant="glass" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {threads.find(t => t.id === activeThread)?.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>{threads.find(t => t.id === activeThread)?.participants} participants</span>
                    <span>{threads.find(t => t.id === activeThread)?.reports} total reports</span>
                    <span>Last activity: {threads.find(t => t.id === activeThread)?.lastActivity}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" icon={<Flag className="w-4 h-4" />}>
                  Report Issue
                </Button>
              </div>
            </Card>

            {/* New Comment */}
            <Card variant="glass" className="p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Add Your Report</h4>
              <div className="space-y-4">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your experience, report an issue, or add helpful information..."
                  className="w-full h-24 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none resize-none"
                />
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs cursor-pointer hover:bg-blue-500/30">
                      #review
                    </span>
                    <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs cursor-pointer hover:bg-red-500/30">
                      #warning
                    </span>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs cursor-pointer hover:bg-green-500/30">
                      #positive
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSubmitComment}
                    icon={<Send className="w-4 h-4" />}
                    disabled={!newComment.trim()}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </Card>

            {/* Comments */}
            <div className="space-y-4">
              {comments[activeThread]?.map((comment) => (
                <Card key={comment.id} variant="glass" className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">{comment.avatar}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-white">{comment.user}</span>
                        {comment.verified && (
                          <Shield className="w-4 h-4 text-blue-400" title="Verified User" />
                        )}
                        <span className="text-gray-400 text-sm flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {comment.time}
                        </span>
                      </div>
                      
                      <p className="text-gray-300 mb-4 leading-relaxed">{comment.content}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {comment.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-2 py-1 rounded-full text-xs ${
                                tag === 'warning' || tag === 'safety' 
                                  ? 'bg-red-500/20 text-red-400'
                                  : tag === 'positive'
                                  ? 'bg-green-500/20 text-green-400'
                                  : 'bg-blue-500/20 text-blue-400'
                              }`}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleVote(comment.id, 'up')}
                            className="flex items-center space-x-1 text-gray-400 hover:text-green-400 transition-colors"
                          >
                            <ThumbsUp className="w-4 h-4" />
                            <span className="text-sm">{comment.votes.up}</span>
                          </button>
                          
                          <button
                            onClick={() => handleVote(comment.id, 'down')}
                            className="flex items-center space-x-1 text-gray-400 hover:text-red-400 transition-colors"
                          >
                            <ThumbsDown className="w-4 h-4" />
                            <span className="text-sm">{comment.votes.down}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscussionDemo;
