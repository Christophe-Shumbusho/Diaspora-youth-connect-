import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  BookOpen, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  TrendingUp,
  Target,
  Award,
  Clock,
  CheckCircle,
  Plus,
  Search
} from 'lucide-react';

const Dashboard = () => {
  const { userProfile } = useAuth();
  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);

  // Mock data - in real app, this would come from Firebase
  useEffect(() => {
    setRecentActivities([
      {
        id: 1,
        type: 'mentorship',
        title: 'New mentorship request',
        description: 'Alice requested to connect with you',
        time: '2 hours ago',
        status: 'pending'
      },
      {
        id: 2,
        type: 'session',
        title: 'Mentorship session completed',
        description: 'Session with John on career guidance',
        time: '1 day ago',
        status: 'completed'
      },
      {
        id: 3,
        type: 'resource',
        title: 'New resource uploaded',
        description: 'CV writing guide by Dr. Sarah',
        time: '3 days ago',
        status: 'new'
      }
    ]);

    setUpcomingSessions([
      {
        id: 1,
        title: 'Career Planning Session',
        mentor: 'Dr. Jean Pierre',
        date: '2024-01-15',
        time: '14:00',
        type: '1-on-1'
      },
      {
        id: 2,
        title: 'Tech Industry Insights',
        mentor: 'Sarah Johnson',
        date: '2024-01-18',
        time: '16:00',
        type: 'Group'
      }
    ]);
  }, []);

  const isYouth = userProfile?.userType === 'youth';
  const isDiaspora = userProfile?.userType === 'diaspora';

  const quickActions = isYouth ? [
    {
      title: 'Find a Mentor',
      description: 'Connect with diaspora professionals',
      icon: <Users className="w-6 h-6" />,
      link: '/mentorship',
      color: 'bg-primary-100 text-primary-600'
    },
    {
      title: 'Browse Resources',
      description: 'Access knowledge hub content',
      icon: <BookOpen className="w-6 h-6" />,
      link: '/knowledge-hub',
      color: 'bg-secondary-100 text-secondary-600'
    },
    {
      title: 'Job Opportunities',
      description: 'Explore career opportunities',
      icon: <Briefcase className="w-6 h-6" />,
      link: '/career-readiness',
      color: 'bg-accent-100 text-accent-600'
    }
  ] : [
    {
      title: 'View Mentees',
      description: 'See mentorship requests',
      icon: <Users className="w-6 h-6" />,
      link: '/mentorship',
      color: 'bg-primary-100 text-primary-600'
    },
    {
      title: 'Share Knowledge',
      description: 'Upload resources and articles',
      icon: <BookOpen className="w-6 h-6" />,
      link: '/knowledge-hub',
      color: 'bg-secondary-100 text-secondary-600'
    },
    {
      title: 'Post Opportunities',
      description: 'Share job and internship openings',
      icon: <Briefcase className="w-6 h-6" />,
      link: '/career-readiness',
      color: 'bg-accent-100 text-accent-600'
    }
  ];

  const stats = isYouth ? [
    { label: 'Active Mentorships', value: '3', icon: <Users className="w-5 h-5" /> },
    { label: 'Sessions Completed', value: '12', icon: <CheckCircle className="w-5 h-5" /> },
    { label: 'Resources Accessed', value: '25', icon: <BookOpen className="w-5 h-5" /> },
    { label: 'Skills Developed', value: '8', icon: <Target className="w-5 h-5" /> }
  ] : [
    { label: 'Active Mentees', value: '5', icon: <Users className="w-5 h-5" /> },
    { label: 'Sessions Conducted', value: '18', icon: <CheckCircle className="w-5 h-5" /> },
    { label: 'Resources Shared', value: '12', icon: <BookOpen className="w-5 h-5" /> },
    { label: 'Impact Score', value: '95%', icon: <Award className="w-5 h-5" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {userProfile?.fullName}!
        </h1>
        <p className="text-gray-600">
          {isYouth 
            ? 'Ready to continue your learning journey?' 
            : 'Ready to inspire the next generation?'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="text-primary-600">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg ${action.color}`}>
                  {action.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Sessions */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Sessions</h2>
            <Link to="/mentorship" className="text-primary-600 hover:text-primary-700 text-sm">
              View all
            </Link>
          </div>
          
          {upcomingSessions.length > 0 ? (
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{session.title}</h3>
                    <p className="text-sm text-gray-600">with {session.mentor}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-500 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {session.date}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {session.time}
                      </span>
                      <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                        {session.type}
                      </span>
                    </div>
                  </div>
                  <button className="btn-primary text-sm">
                    Join
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No upcoming sessions</p>
              <Link to="/mentorship" className="btn-primary">
                Schedule a Session
              </Link>
            </div>
          )}
        </div>

        {/* Recent Activities */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm">
              View all
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.status === 'completed' ? 'bg-green-500' :
                  activity.status === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{activity.title}</h3>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {isYouth ? 'Recommended for You' : 'Suggested Actions'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isYouth ? (
            <>
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <TrendingUp className="w-5 h-5 text-primary-600" />
                  <h3 className="font-semibold">Complete Your Profile</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Add your skills and interests to get better mentor matches.
                </p>
                <Link to="/profile" className="btn-primary text-sm">
                  Update Profile
                </Link>
              </div>
              
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <Search className="w-5 h-5 text-secondary-600" />
                  <h3 className="font-semibold">Find Your Mentor</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Browse available mentors in your field of interest.
                </p>
                <Link to="/mentorship" className="btn-primary text-sm">
                  Browse Mentors
                </Link>
              </div>
              
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <BookOpen className="w-5 h-5 text-accent-600" />
                  <h3 className="font-semibold">Learn New Skills</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Access the latest resources and courses in the knowledge hub.
                </p>
                <Link to="/knowledge-hub" className="btn-primary text-sm">
                  Explore Resources
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <Plus className="w-5 h-5 text-primary-600" />
                  <h3 className="font-semibold">Share Your Expertise</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Upload articles, videos, or resources to help youth learn.
                </p>
                <Link to="/knowledge-hub" className="btn-primary text-sm">
                  Upload Resource
                </Link>
              </div>
              
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <MessageSquare className="w-5 h-5 text-secondary-600" />
                  <h3 className="font-semibold">Respond to Requests</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Review and respond to mentorship requests from youth.
                </p>
                <Link to="/mentorship" className="btn-primary text-sm">
                  View Requests
                </Link>
              </div>
              
              <div className="card">
                <div className="flex items-center space-x-3 mb-3">
                  <Briefcase className="w-5 h-5 text-accent-600" />
                  <h3 className="font-semibold">Post Opportunities</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Share job openings or internship opportunities with the community.
                </p>
                <Link to="/career-readiness" className="btn-primary text-sm">
                  Post Job
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
