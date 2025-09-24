module.exports = {
  // Server Configuration
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // React App Configuration
  REACT_APP_API_URL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
  REACT_APP_SCHOOL_NAME: process.env.REACT_APP_SCHOOL_NAME || 'Divine Grace International School',
  
  // CORS Configuration
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // Build Path
  BUILD_PATH: './build'
};
