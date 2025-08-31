import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Building, 
  Clock, 
  DollarSign, 
  Users, 
  Calendar,
  ArrowLeft,
  Bookmark,
  Share,
  Upload,
  CheckCircle
} from 'lucide-react';

function JobDetails() {
  const { id } = useParams();
  const [hasApplied, setHasApplied] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  // Mock job data - in real app, fetch based on id
  const job = {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    experience: '5+ years',
    description: `We are looking for an experienced Frontend Developer to join our team and help build the next generation of web applications. You'll work closely with our design and backend teams to create exceptional user experiences.

Key Responsibilities:
• Develop and maintain high-quality React applications
• Collaborate with designers to implement pixel-perfect interfaces
• Optimize applications for maximum speed and scalability
• Write clean, maintainable, and well-documented code
• Participate in code reviews and technical discussions

Requirements:
• 5+ years of experience with React and modern JavaScript
• Strong understanding of HTML, CSS, and responsive design
• Experience with TypeScript and state management libraries
• Familiarity with RESTful APIs and GraphQL
• Knowledge of testing frameworks and CI/CD pipelines

We offer:
• Competitive salary and equity package
• Comprehensive health benefits
• Flexible working arrangements
• Professional development opportunities
• Modern office with latest technology`,
    logo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
    postedAt: '2 days ago',
    applicants: 47,
    tags: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML', 'GraphQL'],
    benefits: ['Health Insurance', 'Dental', 'Vision', '401k', 'PTO', 'Remote Work'],
    companyInfo: {
      name: 'TechCorp',
      size: '500-1000 employees',
      industry: 'Technology',
      founded: '2015',
      description: 'TechCorp is a leading technology company focused on creating innovative solutions for modern businesses.'
    }
  };

  const handleApply = async () => {
    setIsApplying(true);
    
    // Simulate API call
    setTimeout(() => {
      setHasApplied(true);
      setIsApplying(false);
      setShowApplicationModal(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/jobs"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to jobs</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            {/* Job Header */}
            <div className="flex items-start space-x-6 mb-8">
              <img
                src={job.logo}
                alt={job.company}
                className="w-16 h-16 rounded-xl object-cover"
              />
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                
                <div className="flex items-center space-x-6 text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <Building className="w-5 h-5" />
                    <span>{job.company}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>{job.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>{job.type}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
                  <span>Posted {job.postedAt}</span>
                  <span>{job.applicants} applicants</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {job.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="prose max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                {job.description}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Apply Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-gray-900 mb-2">
                <DollarSign className="w-6 h-6" />
                <span>{job.salary}</span>
              </div>
              <p className="text-gray-600">Annual salary</p>
            </div>

            {hasApplied ? (
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Application Submitted</h3>
                <p className="text-sm text-gray-600 mb-4">
                  We've received your application and will be in touch soon.
                </p>
                <Link
                  to="/dashboard"
                  className="block w-full bg-gray-100 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  View Dashboard
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => setShowApplicationModal(true)}
                  disabled={isApplying}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isApplying ? 'Applying...' : 'Apply Now'}
                </button>
                
                <div className="flex space-x-2">
                  <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Bookmark className="w-4 h-4" />
                    <span className="text-sm">Save</span>
                  </button>
                  
                  <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">About {job.companyInfo.name}</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Industry:</span>
                <span className="text-gray-900">{job.companyInfo.industry}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Company size:</span>
                <span className="text-gray-900">{job.companyInfo.size}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Founded:</span>
                <span className="text-gray-900">{job.companyInfo.founded}</span>
              </div>
            </div>

            <p className="text-gray-700 text-sm mt-4 leading-relaxed">
              {job.companyInfo.description}
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Benefits & Perks</h3>
            
            <div className="grid grid-cols-2 gap-2">
              {job.benefits.map(benefit => (
                <div key={benefit} className="flex items-center space-x-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Apply for {job.title}</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us why you're interested in this position..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resume
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload your resume or drag and drop</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowApplicationModal(false)}
                className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              
              <button
                onClick={handleApply}
                disabled={isApplying}
                className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isApplying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetails;