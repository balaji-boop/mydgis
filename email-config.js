// Email Configuration
// Replace 'your_gmail_app_password_here' with your actual Gmail app password
// To get a Gmail app password:
// 1. Go to your Google Account settings
// 2. Enable 2-factor authentication
// 3. Generate an app password for this application

module.exports = {
  email: {
    user: 'samsonfrancisinjesus@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your_gmail_app_password_here'
  }
};
