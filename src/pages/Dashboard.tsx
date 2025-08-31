import React from 'react';
import { 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Users, 
  Eye,
  Calendar,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Applications Sent', value: 12, icon: FileText, color: 'blue' },
    { label: 'Profile Views', value: 45, icon: Eye, color: 'green' },
    { label: 'Job Matches', value: 8, icon: Briefcase, color: 'purple' },
    { label: 'Network Growth', value: 24, icon: Users, color: 'orange' },
  ];

  const recentApplications = [
    {
      id: '1',
      company: 'TechCorp',
      position: 'Senior Frontend Developer',
      status: 'pending',
      appliedAt: '2 days ago',
      logo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Product Manager',
      status: 'interview',
      appliedAt: '1 week ago',
      logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      company: 'DataFlow Inc.',
      position: 'Data Scientist',
      status: 'rejected',
      appliedAt: '2 weeks ago',
      logo: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'interview':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <X className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'interview':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
            <Link to="/jobs" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {recentApplications.map((application) => (
              <div key={application.id} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
                <img
                  src={application.logo}
                  alt={application.company}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{application.position}</h3>
                  <p className="text-sm text-gray-600">{application.company}</p>
                  <p className="text-xs text-gray-500">{application.appliedAt}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {getStatusIcon(application.status)}
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Activity Summary</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">New job matches</p>
                  <p className="text-sm text-gray-600">3 new positions for you</p>
                </div>
              </div>
              <Link to="/jobs" className="text-blue-600 font-medium text-sm hover:text-blue-800">
                View
              </Link>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Profile performance</p>
                  <p className="text-sm text-gray-600">20% increase in views</p>
                </div>
              </div>
              <Link to="/profile" className="text-green-600 font-medium text-sm hover:text-green-800">
                View
              </Link>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Network updates</p>
                  <p className="text-sm text-gray-600">5 connection requests</p>
                </div>
              </div>
              <button className="text-purple-600 font-medium text-sm hover:text-purple-800">
                Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;