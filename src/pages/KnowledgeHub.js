import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  MessageSquare,
  User,
  Calendar,
  Tag,
  Play,
  FileText,
  Video,
  Upload
} from 'lucide-react';

const KnowledgeHub = () => {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('resources');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [resources, setResources] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const isYouth = userProfile?.userType === 'youth';
  const isDiaspora = userProfile?.userType === 'diaspora';

  // Mock data - in real app, this would come from Firebase
  useEffect(() => {
    setResources([
      {
        id: 1,
        title: 'CV Writing Guide for Tech Jobs',
        author: 'Dr. Sarah Johnson',
        type: 'document',
        category: 'Career Development',
        description: 'Comprehensive guide on writing effective CVs for technology positions, including tips from hiring managers.',
        downloads: 156,
        views: 342,
        rating: 4.8,
        tags: ['CV', 'Resume', 'Tech Jobs', 'Career'],
        date: '2024-01-10',
        fileSize: '2.3 MB',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&h=200&fit=crop'
      },
      {
        id: 2,
        title: 'Introduction to Machine Learning',
        author: 'Dr. Alice Uwimana',
        type: 'video',
        category: 'Technology',
        description: 'A beginner-friendly introduction to machine learning concepts and applications.',
        downloads: 89,
        views: 234,
        rating: 4.9,
        tags: ['Machine Learning', 'AI', 'Data Science', 'Beginner'],
        date: '2024-01-08',
        duration: '45 min',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop'
      },
      {
        id: 3,
        title: 'Business Strategy Workshop',
        author: 'Jean Pierre',
        type: 'video',
        category: 'Business',
        description: 'Workshop on developing effective business strategies for startups and growing companies.',
        downloads: 67,
        views: 189,
        rating: 4.7,
        tags: ['Business Strategy', 'Startup', 'Entrepreneurship'],
        date: '2024-01-05',
        duration: '90 min',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop'
      }
    ]);

    setQuestions([
      {
        id: 1,
        title: 'How to prepare for technical interviews?',
        author: 'John Doe',
        category: 'Career Development',
        description: 'I have my first technical interview next week. What should I focus on to prepare effectively?',
        answers: 3,
        views: 45,
        date: '2024-01-12',
        status: 'answered'
      },
      {
        id: 2,
        title: 'Best practices for remote work productivity',
        author: 'Marie Claire',
        category: 'Workplace',
        description: 'Starting my first remote job. Any tips on staying productive and maintaining work-life balance?',
        answers: 1,
        views: 23,
        date: '2024-01-11',
        status: 'open'
      }
    ]);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'Career Development', name: 'Career Development' },
    { id: 'Technology', name: 'Technology' },
    { id: 'Business', name: 'Business' },
    { id: 'Workplace', name: 'Workplace' },
    { id: 'Education', name: 'Education' }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderResourceCard = (resource) => (
    <div key={resource.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex space-x-4">
        <div className="flex-shrink-0">
          <img 
            src={resource.image} 
            alt={resource.title}
            className="w-32 h-24 rounded-lg object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900">{resource.title}</h3>
            <div className="flex items-center space-x-1">
              <span className="text-sm text-gray-500">{resource.rating}</span>
              <span className="text-yellow-400">★</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
          
          <div className="flex items-center space-x-4 mb-3">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">{resource.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">{resource.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              {resource.type === 'video' ? (
                <Play className="w-4 h-4 text-gray-400" />
              ) : (
                <FileText className="w-4 h-4 text-gray-400" />
              )}
              <span className="text-sm text-gray-600">
                {resource.type === 'video' ? resource.duration : resource.fileSize}
              </span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {resource.tags.map((tag, index) => (
              <span key={index} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Download className="w-4 h-4" />
                <span>{resource.downloads}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{resource.views}</span>
              </div>
            </div>
            <button className="btn-primary text-sm">
              <Download className="w-4 h-4 mr-1" />
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderQuestionCard = (question) => (
    <div key={question.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-900">{question.title}</h3>
        <span className={`text-xs px-2 py-1 rounded ${
          question.status === 'answered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {question.status}
        </span>
      </div>
      
      <p className="text-sm text-gray-600 mb-3">{question.description}</p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <User className="w-4 h-4" />
            <span>{question.author}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{question.date}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MessageSquare className="w-4 h-4" />
            <span>{question.answers} answers</span>
          </div>
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{question.views} views</span>
          </div>
        </div>
        <button className="btn-secondary text-sm">
          Answer
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Knowledge Hub</h1>
            <p className="text-gray-600">
              Access resources, workshops, and expert insights from the diaspora community
            </p>
          </div>
          {isDiaspora && (
            <button 
              onClick={() => setShowUploadModal(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Share Resource
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('resources')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'resources'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Resources
          </button>
          <button
            onClick={() => setActiveTab('questions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'questions'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Ask an Expert
          </button>
          <button
            onClick={() => setActiveTab('workshops')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'workshops'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Workshops
          </button>
        </nav>
      </div>

      {/* Resources Section */}
      {activeTab === 'resources' && (
        <div>
          {/* Search and Filter */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search resources by title, description, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="grid gap-6">
            {filteredResources.length > 0 ? (
              filteredResources.map(renderResourceCard)
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Questions Section */}
      {activeTab === 'questions' && (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex-1 relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Ask Question
            </button>
          </div>

          <div className="grid gap-6">
            {questions.length > 0 ? (
              questions.map(renderQuestionCard)
            ) : (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
                <p className="text-gray-600">Be the first to ask a question!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Workshops Section */}
      {activeTab === 'workshops' && (
        <div>
          <div className="text-center py-12">
            <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Workshops Coming Soon</h3>
            <p className="text-gray-600">Live workshops and training sessions will be available here</p>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Share a Resource</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input type="text" className="input-field" placeholder="Resource title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea className="input-field" rows={3} placeholder="Describe your resource"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select className="input-field">
                  <option>Career Development</option>
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Workplace</option>
                  <option>Education</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1">
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeHub;
