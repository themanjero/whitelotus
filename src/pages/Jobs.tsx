import React, { useState } from 'react';
import { Search, Filter, MapPin, Briefcase, Clock } from 'lucide-react';
import JobCard from '../components/JobCard';

function Jobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    location: '',
    type: '',
    experience: '',
    salary: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const mockJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      description: 'We are looking for an experienced Frontend Developer to join our team and help build the next generation of web applications...',
      logo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
      postedAt: '2 days ago',
      tags: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML']
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $140k',
      description: 'Join our product team to drive innovation and shape the future of our platform. Experience with agile methodologies required...',
      logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      postedAt: '1 week ago',
      tags: ['Product Management', 'Agile', 'Strategy', 'Analytics']
    },
    {
      id: '3',
      title: 'Data Scientist',
      company: 'DataFlow Inc.',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$110k - $150k',
      description: 'Looking for a passionate Data Scientist to join our AI team and work on cutting-edge machine learning projects...',
      logo: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400',
      postedAt: '3 days ago',
      tags: ['Python', 'Machine Learning', 'TensorFlow', 'SQL']
    },
    {
      id: '4',
      title: 'UX Designer',
      company: 'DesignHub',
      location: 'Los Angeles, CA',
      type: 'Contract',
      salary: '$80k - $100k',
      description: 'Create beautiful and intuitive user experiences for our mobile and web applications. Portfolio review required...',
      logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
      postedAt: '5 days ago',
      tags: ['Figma', 'Sketch', 'User Research', 'Prototyping']
    }
  ];

  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];
  const salaryRanges = ['$0 - $50k', '$50k - $100k', '$100k - $150k', '$150k+'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Job Opportunities</h1>
        <p className="text-gray-600 mt-2">Discover your next career move</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jobs, companies, or keywords..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>

          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Search Jobs
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select
                  value={selectedFilters.location}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any location</option>
                  <option value="san-francisco">San Francisco, CA</option>
                  <option value="new-york">New York, NY</option>
                  <option value="remote">Remote</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                <select
                  value={selectedFilters.type}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any type</option>
                  {jobTypes.map(type => (
                    <option key={type} value={type.toLowerCase().replace(' ', '-')}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                <select
                  value={selectedFilters.experience}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, experience: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any level</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level.toLowerCase().replace(' ', '-')}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                <select
                  value={selectedFilters.salary}
                  onChange={(e) => setSelectedFilters(prev => ({ ...prev, salary: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any salary</option>
                  {salaryRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Job Results */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing <span className="font-medium text-gray-900">{mockJobs.length}</span> jobs
          </p>
          
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Most relevant</option>
            <option>Most recent</option>
            <option>Salary: High to low</option>
            <option>Salary: Low to high</option>
          </select>
        </div>

        <div className="space-y-4">
          {mockJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;