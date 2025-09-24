// API Configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? window.location.origin 
  : 'http://localhost:5000';

export const API_ENDPOINTS = {
  ADMISSIONS: `${API_BASE_URL}/api/admissions`,
  CHAT_LEADS: `${API_BASE_URL}/api/chat-leads`,
  ADMIN_ADMISSIONS: `${API_BASE_URL}/api/admin/admissions`,
  ADMIN_CHAT_LEADS: `${API_BASE_URL}/api/admin/chat-leads`,
  HEALTH: `${API_BASE_URL}/api/health`
};

export const ADMIN_TOKEN = 'Bearer admin123';
