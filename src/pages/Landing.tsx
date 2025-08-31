import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  MessageCircle, 
  Bell, 
  TrendingUp,
  Users,
  Building,
  MapPin,
  Heart,
  MessageSquare,
  Share,
  Image,
  Video,
  FileText
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';
import JobCard from '../components/JobCard';

function Landing() {
  const { user } = useAuth();
  const [postContent, setPostContent] = useState('');

  const mockPosts = [
    {
      id: '1',
      author: {
        name: 'Sarah Johnson',
        title: 'Senior Software Engineer at Microsoft',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      content: 'Excited to share that our team just launched a new feature that improves user experience by 40%! The power of collaborative innovation never ceases to amaze me.',
      timestamp: '2h',
      likes: 24,
      comments: 8,
      shares: 3,
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '2',
      author: {
        name: 'Tech Innovators Inc.',
        title: 'Technology Company',
        avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      content: 'We\'re hiring! Looking for passionate developers to join our growing team. Remote-friendly positions available in React, Node.js, and DevOps.',
      timestamp: '4h',
      likes: 156,
      comments: 42,
      shares: 18
    }
  ];

  const suggestedJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      logo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $140k',
      logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover" />
                ) : (
                  <span className="text-white text-2xl font-bold">
                    {user?.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-sm text-gray-600">{user?.title || 'Professional'}</p>
            </div>
            
            <div className="mt-6 space-y-3">
              <Link
                to="/jobs"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Briefcase className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900">Browse Jobs</span>
              </Link>
              
              <Link
                to="/dashboard"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <TrendingUp className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900">Dashboard</span>
              </Link>
              
              <Link
                to="/messages"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900">Messages</span>
              </Link>
              
              <Link
                to="/notifications"
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900">Notifications</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-6">
          {/* Create Post */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <span className="text-white font-medium">
                    {user?.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex-1">
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Share an update..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Image className="w-5 h-5" />
                  <span className="text-sm">Photo</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Video className="w-5 h-5" />
                  <span className="text-sm">Video</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm">Document</span>
                </button>
              </div>
              
              <button
                disabled={!postContent.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </div>

          {/* Feed */}
          <div className="space-y-6">
            {mockPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3">
          {/* Suggested Jobs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Suggested Jobs</h3>
              <Link to="/jobs" className="text-sm text-blue-600 hover:text-blue-800">
                View all
              </Link>
            </div>
            
            <div className="space-y-4">
              {suggestedJobs.map(job => (
                <div key={job.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
                  <div className="flex items-start space-x-3">
                    <img src={job.logo} alt={job.company} className="w-10 h-10 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm truncate">{job.title}</h4>
                      <p className="text-sm text-gray-600">{job.company}</p>
                      <p className="text-xs text-gray-500 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {job.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Trending</h3>
            
            <div className="space-y-3">
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#RemoteWork</p>
                <p className="text-xs text-gray-600">12,453 posts</p>
              </div>
              
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#TechJobs</p>
                <p className="text-xs text-gray-600">8,921 posts</p>
              </div>
              
              <div className="hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors">
                <p className="font-medium text-sm text-gray-900">#CareerGrowth</p>
                <p className="text-xs text-gray-600">6,734 posts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;