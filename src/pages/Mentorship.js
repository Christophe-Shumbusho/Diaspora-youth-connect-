import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  MessageSquare,
  Video,
  UserPlus,
  BookOpen,
  Briefcase
} from 'lucide-react';

const Mentorship = () => {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mentors, setMentors] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [sessions, setSessions] = useState([]);

  const isYouth = userProfile?.userType === 'youth';
  const isDiaspora = userProfile?.userType === 'diaspora';

  // Mock data - in real app, this would come from Firebase
  useEffect(() => {
    setMentors([
      {
        id: 1,
        name: 'Dr. Jean Pierre',
        title: 'Senior Software Engineer',
        company: 'Google',
        location: 'San Francisco, USA',
        rating: 4.9,
        reviews: 24,
        expertise: ['Software Development', 'AI/ML', 'Career Guidance'],
        bio: 'Experienced software engineer with 10+ years in tech industry. Passionate about mentoring African youth in technology.',
        hourlyRate: 50,
        available: true,
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        title: 'Product Manager',
        company: 'Microsoft',
        location: 'Seattle, USA',
        rating: 4.8,
        reviews: 18,
        expertise: ['Product Management', 'Business Strategy', 'Leadership'],
        bio: 'Product leader with experience in scaling products from 0 to millions of users. Love helping others grow their careers.',
        hourlyRate: 45,
        available: true,
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      {
        id: 3,
        name: 'Dr. Alice Uwimana',
        title: 'Data Scientist',
        company: 'Netflix',
        location: 'Los Angeles, USA',
        rating: 4.7,
        reviews: 15,
        expertise: ['Data Science', 'Machine Learning', 'Analytics'],
        bio: 'Data scientist working on recommendation systems. Committed to helping African youth enter the data science field.',
        hourlyRate: 55,
        available: false,
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      }
    ]);

    setMentees([
      {
        id: 1,
        name: 'John Doe',
        title: 'Computer Science Student',
        location: 'Kigali, Rwanda',
        interests: ['Software Development', 'Web Development'],
        bio: 'Final year computer science student looking to break into the tech industry.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      {
        id: 2,
        name: 'Marie Claire',
        title: 'Recent Graduate',
        location: 'Kigali, Rwanda',
        interests: ['Business', 'Marketing'],
        bio: 'Business graduate seeking guidance on starting a career in marketing.',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
      }
    ]);

    setSessions([
      {
        id: 1,
        title: 'Career Planning Session',
        mentor: 'Dr. Jean Pierre',
        mentee: 'John Doe',
        date: '2024-01-15',
        time: '14:00',
        duration: 60,
        type: '1-on-1',
        status: 'upcoming'
      },
      {
        id: 2,
        title: 'Product Management Workshop',
        mentor: 'Sarah Johnson',
        mentee: 'Group Session',
        date: '2024-01-18',
        time: '16:00',
        duration: 90,
        type: 'Group',
        status: 'upcoming'
      }
    ]);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'tech', name: 'Technology' },
    { id: 'business', name: 'Business' },
    { id: 'healthcare', name: 'Healthcare' },
    { id: 'education', name: 'Education' },
    { id: 'finance', name: 'Finance' }
  ];

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || mentor.expertise.some(exp => 
      exp.toLowerCase().includes(selectedCategory)
    );
    return matchesSearch && matchesCategory;
  });

  const renderMentorCard = (mentor) => (
    <div key={mentor.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <img 
          src={mentor.image} 
          alt={mentor.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">{mentor.rating}</span>
              <span className="text-sm text-gray-500">({mentor.reviews})</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-1">{mentor.title}</p>
          <p className="text-sm text-gray-500 mb-2">{mentor.company}</p>
          
          <div className="flex items-center space-x-2 mb-3">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{mentor.location}</span>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {mentor.expertise.slice(0, 3).map((skill, index) => (
              <span key={index} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                {skill}
              </span>
            ))}
          </div>
          
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{mentor.bio}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="font-medium text-gray-900">${mentor.hourlyRate}</span>
              <span className="text-gray-500">/hour</span>
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary text-sm">
                <MessageSquare className="w-4 h-4 mr-1" />
                Message
              </button>
              <button className="btn-primary text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                Book Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMenteeCard = (mentee) => (
    <div key={mentee.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <img 
          src={mentee.image} 
          alt={mentee.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{mentee.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{mentee.title}</p>
          
          <div className="flex items-center space-x-2 mb-3">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{mentee.location}</span>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {mentee.interests.map((interest, index) => (
              <span key={index} className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
                {interest}
              </span>
            ))}
          </div>
          
          <p className="text-sm text-gray-600 mb-4">{mentee.bio}</p>
          
          <button className="btn-primary text-sm">
            <UserPlus className="w-4 h-4 mr-1" />
            Accept Request
          </button>
        </div>
      </div>
    </div>
  );

  const renderSessionCard = (session) => (
    <div key={session.id} className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">{session.title}</h3>
        <span className={`text-xs px-2 py-1 rounded ${
          session.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
        }`}>
          {session.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">
            {isYouth ? `Mentor: ${session.mentor}` : `Mentee: ${session.mentee}`}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{session.date}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{session.time} ({session.duration} min)</span>
        </div>
        <div className="flex items-center space-x-2">
          <Video className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">{session.type}</span>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <button className="btn-primary text-sm flex-1">
          Join Session
        </button>
        <button className="btn-secondary text-sm">
          Reschedule
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentorship</h1>
        <p className="text-gray-600">
          {isYouth 
            ? 'Connect with diaspora professionals and accelerate your career growth'
            : 'Share your expertise and guide the next generation of Rwandan professionals'
          }
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('browse')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'browse'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {isYouth ? 'Browse Mentors' : 'Browse Mentees'}
          </button>
          <button
            onClick={() => setActiveTab('sessions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'sessions'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            My Sessions
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'requests'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {isYouth ? 'My Requests' : 'Mentorship Requests'}
          </button>
        </nav>
      </div>

      {/* Browse Section */}
      {activeTab === 'browse' && (
        <div>
          {/* Search and Filter */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={isYouth ? "Search mentors by name or expertise..." : "Search mentees..."}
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
            {isYouth ? (
              filteredMentors.length > 0 ? (
                filteredMentors.map(renderMentorCard)
              ) : (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No mentors found</h3>
                  <p className="text-gray-600">Try adjusting your search criteria</p>
                </div>
              )
            ) : (
              mentees.length > 0 ? (
                mentees.map(renderMenteeCard)
              ) : (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No mentee requests</h3>
                  <p className="text-gray-600">Check back later for new requests</p>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Sessions Section */}
      {activeTab === 'sessions' && (
        <div>
          <div className="grid gap-6">
            {sessions.length > 0 ? (
              sessions.map(renderSessionCard)
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No sessions scheduled</h3>
                <p className="text-gray-600">
                  {isYouth 
                    ? 'Book a session with a mentor to get started'
                    : 'Accept mentorship requests to schedule sessions'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Requests Section */}
      {activeTab === 'requests' && (
        <div>
          <div className="grid gap-6">
            {isYouth ? (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
                <p className="text-gray-600">Your mentorship requests will appear here</p>
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
                <p className="text-gray-600">New mentorship requests will appear here</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Mentorship;
