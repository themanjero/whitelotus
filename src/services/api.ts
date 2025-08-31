import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pragma_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pragma_token');
      localStorage.removeItem('pragma_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string) => 
    api.post('/auth/register', { email, password, name }),
  resetPassword: (email: string) => 
    api.post('/auth/reset-password', { email }),
};

export const jobService = {
  getJobs: (filters?: any) => api.get('/jobs', { params: filters }),
  getJob: (id: string) => api.get(`/jobs/${id}`),
  applyToJob: (jobId: string, applicationData: any) => 
    api.post(`/jobs/${jobId}/apply`, applicationData),
  getMyApplications: () => api.get('/jobs/applications'),
};

export const postService = {
  getPosts: () => api.get('/posts'),
  createPost: (postData: any) => api.post('/posts', postData),
  likePost: (postId: string) => api.post(`/posts/${postId}/like`),
  commentOnPost: (postId: string, comment: string) => 
    api.post(`/posts/${postId}/comments`, { comment }),
  sharePost: (postId: string) => api.post(`/posts/${postId}/share`),
};

export const messageService = {
  getConversations: () => api.get('/messages'),
  getMessages: (conversationId: string) => api.get(`/messages/${conversationId}`),
  sendMessage: (conversationId: string, message: string) => 
    api.post(`/messages/${conversationId}`, { message }),
  startConversation: (userId: string) => api.post('/messages/start', { userId }),
};

export const notificationService = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (notificationId: string) => 
    api.patch(`/notifications/${notificationId}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
};

export const profileService = {
  getProfile: () => api.get('/profile'),
  updateProfile: (profileData: any) => api.patch('/profile', profileData),
  uploadFile: (file: File, type: 'cv' | 'cover-letter' | 'avatar' | 'media') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return api.post('/profile/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;