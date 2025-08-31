import React from 'react';
import { MapPin, Building, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  logo: string;
  postedAt: string;
  tags: string[];
}

interface JobCardProps {
  job: Job;
  compact?: boolean;
}

function JobCard({ job, compact = false }: JobCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-12 h-12 rounded-lg object-cover"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Link 
                to={`/jobs/${job.id}`}
                className="block font-semibold text-gray-900 hover:text-blue-600 transition-colors"
              >
                {job.title}
              </Link>
              
              <div className="flex items-center space-x-1 text-gray-600 mt-1">
                <Building className="w-4 h-4" />
                <span className="text-sm">{job.company}</span>
              </div>
              
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                
                {job.salary && (
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                )}
              </div>
            </div>
            
            <span className="text-xs text-gray-500">{job.postedAt}</span>
          </div>
          
          {!compact && (
            <>
              <p className="text-gray-700 mt-3 text-sm leading-relaxed line-clamp-2">
                {job.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-3">
                {job.tags.slice(0, 3).map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {job.tags.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                    +{job.tags.length - 3} more
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCard;