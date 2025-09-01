import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Briefcase, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Building,
  Plus,
  BookOpen,
  Target,
  TrendingUp,
  FileText,
  ExternalLink
} from 'lucide-react';

const CareerReadiness = () => {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [jobs, setJobs] = useState([]);
  const [internships, setInternships] = useState([]);
  const [showPostJobModal, setShowPostJobModal] = useState(false);

  const isYouth = userProfile?.userType === 'youth';
  const isDiaspora = userProfile?.userType === 'diaspora';

  // Mock data - in real app, this would come from Firebase
  useEffect(() => {
    setJobs([
      {
        id: 1,
        title: 'Software Engineer',
        company: 'TechCorp Rwanda',
        location: 'Kigali, Rwanda',
        type: 'Full-time',
        salary: '$2,000 - $3,500',
        description: 'We are looking for a talented software engineer to join our growing team in Kigali.',
        requirements: ['React', 'Node.js', '3+ years experience'],
        postedDate: '2024-01-10',
        category: 'Technology',
        remote: false,
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop'
      },
      {
        id: 2,
        title: 'Marketing Manager',
        company: 'Global Solutions Ltd',
        location: 'Remote',
        type: 'Full-time',
        salary: '$3,000 - $4,500',
        description: 'Lead marketing initiatives for our expanding operations in East Africa.',
        requirements: ['Digital Marketing', 'Team Leadership', '5+ years experience'],
        postedDate: '2024-01-08',
        category: 'Marketing',
        remote: true,
        logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop'
      },
      {
        id: 3,
        title: 'Data Analyst',
        company: 'Innovation Hub',
        location: 'Kigali, Rwanda',
        type: 'Contract',
        salary: '$1,500 - $2,500',
        description: 'Analyze data to drive business decisions and improve operational efficiency.',
        requirements: ['Python', 'SQL', 'Data Visualization', '2+ years experience'],
        postedDate: '2024-01-05',
        category: 'Data',
        remote: false,
        logo: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop'
      }
    ]);

    setInternships([
      {
        id: 1,
        title: 'Software Development Intern',
        company: 'StartupXYZ',
        location: 'Kigali, Rwanda',
        duration: '3 months',
        stipend: '$500/month',
        description: 'Gain hands-on experience in full-stack development with modern technologies.',
        requirements: ['JavaScript', 'Basic programming knowledge'],
        postedDate: '2024-01-12',
        category: 'Technology',
        remote: false
      },
      {
        id: 2,
        title: 'Business Development Intern',
        company: 'Growth Partners',
        location: 'Remote',
        duration: '6 months',
        stipend: '$400/month',
        description: 'Learn about business development and market expansion strategies.',
        requirements: ['Business background', 'Communication skills'],
        postedDate: '2024-01-10',
        category: 'Business',
        remote: true
      }
    ]);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'Technology', name: 'Technology' },
    { id: 'Marketing', name: 'Marketing' },
    { id: 'Business', name: 'Business' },
    { id: 'Data', name: 'Data & Analytics' },
    { id: 'Finance', name: 'Finance' }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || internship.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderJobCard = (job) => (
    <div key={job.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <img 
          src={job.logo} 
          alt={job.company}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-gray-900">{job.title}</h3>
              <p className="text-sm text-gray-600">{job.company}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded ${
              job.type === 'Full-time' ? 'bg-green-100 text-green-700' :
              job.type === 'Part-time' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
            }`}>
              {job.type}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4" />
              <span>{job.salary}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{job.postedDate}</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-3">{job.description}</p>
          
          <div className="flex flex-wrap gap-1 mb-4">
            {job.requirements.map((req, index) => (
              <span key={index} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                {req}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {job.remote && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                  Remote
                </span>
              )}
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary text-sm">
                Save
              </button>
              <button className="btn-primary text-sm">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInternshipCard = (internship) => (
    <div key={internship.id} className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{internship.title}</h3>
          <p className="text-sm text-gray-600">{internship.company}</p>
        </div>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
          Internship
        </span>
      </div>
      
      <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
        <div className="flex items-center space-x-1">
          <MapPin className="w-4 h-4" />
          <span>{internship.location}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Calendar className="w-4 h-4" />
          <span>{internship.duration}</span>
        </div>
        <div className="flex items-center space-x-1">
          <DollarSign className="w-4 h-4" />
          <span>{internship.stipend}</span>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-3">{internship.description}</p>
      
      <div className="flex flex-wrap gap-1 mb-4">
        {internship.requirements.map((req, index) => (
          <span key={index} className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
            {req}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">Posted: {internship.postedDate}</span>
        <button className="btn-primary text-sm">
          Apply Now
        </button>
      </div>
    </div>
  );

  const careerTools = [
    {
      title: 'Resume Builder',
      description: 'Create professional resumes with our easy-to-use builder',
      icon: <FileText className="w-8 h-8" />,
      color: 'bg-primary-100 text-primary-600'
    },
    {
      title: 'Interview Practice',
      description: 'Practice common interview questions with AI feedback',
      icon: <Target className="w-8 h-8" />,
      color: 'bg-secondary-100 text-secondary-600'
    },
    {
      title: 'Career Assessment',
      description: 'Discover your strengths and career path',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'bg-accent-100 text-accent-600'
    },
    {
      title: 'Skills Gap Analysis',
      description: 'Identify skills you need to develop',
      icon: <BookOpen className="w-8 h-8" />,
      color: 'bg-green-100 text-green-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Readiness</h1>
            <p className="text-gray-600">
              Find job opportunities, internships, and tools to advance your career
            </p>
          </div>
          {isDiaspora && (
            <button 
              onClick={() => setShowPostJobModal(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Post Opportunity
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'jobs'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Job Board
          </button>
          <button
            onClick={() => setActiveTab('internships')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'internships'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Internships
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'tools'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Career Tools
          </button>
        </nav>
      </div>

      {/* Jobs Section */}
      {activeTab === 'jobs' && (
        <div>
          {/* Search and Filter */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search jobs by title, company, or keywords..."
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
            {filteredJobs.length > 0 ? (
              filteredJobs.map(renderJobCard)
            ) : (
              <div className="text-center py-12">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Internships Section */}
      {activeTab === 'internships' && (
        <div>
          {/* Search and Filter */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search internships..."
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
            {filteredInternships.length > 0 ? (
              filteredInternships.map(renderInternshipCard)
            ) : (
              <div className="text-center py-12">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No internships found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Career Tools Section */}
      {activeTab === 'tools' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerTools.map((tool, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  {tool.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{tool.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{tool.description}</p>
                <button className="btn-primary text-sm">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showPostJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Post Job Opportunity</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Title
                </label>
                <input type="text" className="input-field" placeholder="e.g., Software Engineer" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <input type="text" className="input-field" placeholder="Company name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input type="text" className="input-field" placeholder="City, Country" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Type
                </label>
                <select className="input-field">
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea className="input-field" rows={4} placeholder="Job description and requirements"></textarea>
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowPostJobModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1">
                  Post Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerReadiness;
