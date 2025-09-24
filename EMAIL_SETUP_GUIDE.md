# Email Setup Guide for Divine Grace International School

## Overview
This guide explains how to set up email functionality for sending admission confirmation emails when admission forms are submitted.

## Features Implemented

### 1. Admin Notification Email
- **Recipient**: samsonfrancisinjesus@gmail.com
- **Trigger**: When a new admission form is submitted
- **Content**: Complete application details including student info, parent info, and contact details

### 2. Parent Confirmation Emails
- **Recipients**: Father's email and/or Mother's email (if provided in the form)
- **Trigger**: When a new admission form is submitted
- **Content**: Confirmation message with application summary and next steps

## Setup Instructions

### Step 1: Gmail App Password Setup

1. **Enable 2-Factor Authentication**
   - Go to your Google Account settings: https://myaccount.google.com/
   - Navigate to Security → 2-Step Verification
   - Enable 2-factor authentication if not already enabled

2. **Generate App Password**
   - Go to Security → App passwords
   - Select "Mail" as the app
   - Select "Other" as the device
   - Enter "Divine Grace School" as the name
   - Click "Generate"
   - Copy the 16-character password (e.g., "abcd efgh ijkl mnop")

### Step 2: Update Email Configuration

1. **Edit the email-config.js file**
   ```javascript
   module.exports = {
     email: {
       user: 'samsonfrancisinjesus@gmail.com',
       pass: 'your_16_character_app_password_here' // Replace with your actual app password
     }
   };
   ```

2. **Alternative: Use Environment Variable**
   - Create a `.env` file in the project root (if not exists)
   - Add: `EMAIL_PASSWORD=your_16_character_app_password_here`
   - The system will automatically use the environment variable if available

### Step 3: Test the Setup

1. **Start the server**
   ```bash
   npm run server
   # or
   node server.js
   ```

2. **Submit a test admission form**
   - Go to the admission form page
   - Fill out the form with test data
   - Submit the form

3. **Check for emails**
   - Check samsonfrancisinjesus@gmail.com for admin notification
   - Check parent emails (if provided in the form) for confirmation emails

## Email Templates

### Admin Notification Email
- **Subject**: "New Admission Application - [Student Name]"
- **Content**: Detailed application information with all form fields
- **Design**: Professional HTML template with school branding

### Parent Confirmation Email
- **Subject**: "Admission Application Confirmation - [Student Name]"
- **Content**: Confirmation message with application summary
- **Design**: Professional HTML template with school branding

## Troubleshooting

### Common Issues

1. **"Authentication failed" error**
   - Ensure 2-factor authentication is enabled
   - Verify the app password is correct
   - Make sure you're using the app password, not your regular Gmail password

2. **"Connection refused" error**
   - Check if the server is running on port 5000
   - Ensure no firewall is blocking the connection
   - Verify the email configuration is correct

3. **Emails not being sent**
   - Check server console for error messages
   - Verify email addresses are valid
   - Ensure the email configuration is properly set

### Debug Steps

1. **Check server logs**
   ```bash
   node server.js
   ```
   Look for email-related console messages

2. **Test email configuration**
   ```javascript
   // Add this to server.js temporarily for testing
   const testEmail = async () => {
     try {
       await transporter.verify();
       console.log('Email configuration is valid');
     } catch (error) {
       console.error('Email configuration error:', error);
     }
   };
   testEmail();
   ```

## Security Notes

- **Never commit email passwords to version control**
- **Use environment variables for production deployments**
- **Regularly rotate app passwords**
- **Monitor email sending logs for unusual activity**

## Production Deployment

For production deployment, consider:

1. **Using a dedicated email service** (SendGrid, Mailgun, etc.)
2. **Setting up email templates** in a template service
3. **Implementing email queuing** for high-volume scenarios
4. **Adding email delivery tracking**
5. **Setting up email bounce handling**

## Support

If you encounter issues:
1. Check the server console for error messages
2. Verify the Gmail app password setup
3. Test with a simple email first
4. Check network connectivity and firewall settings

## Files Modified

- `server.js` - Added email functionality
- `email-config.js` - Email configuration
- `package.json` - Added nodemailer dependency

## API Endpoints

- `POST /api/admissions` - Submits admission form and sends emails
- `GET /api/health` - Health check endpoint

The email functionality is now fully integrated into the admission system!

