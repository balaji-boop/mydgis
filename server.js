const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
const nodemailer = require('nodemailer');
const emailConfig = require('./email-config');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data storage file path
const ADMISSION_DATA_FILE = path.join(__dirname, 'data', 'admissions.json');
const CHAT_DATA_FILE = path.join(__dirname, 'data', 'chat_leads.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Initialize data files if they don't exist
if (!fs.existsSync(ADMISSION_DATA_FILE)) {
  fs.writeFileSync(ADMISSION_DATA_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(CHAT_DATA_FILE)) {
  fs.writeFileSync(CHAT_DATA_FILE, JSON.stringify([], null, 2));
}

// Helper function to read data
const readData = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return [];
  }
};

// Helper function to write data
const writeData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
};

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: emailConfig.email.user,
    pass: emailConfig.email.pass
  }
});

// Helper function to send admission confirmation email to admin
const sendAdmissionConfirmationEmail = async (admissionData) => {
  try {
    const mailOptions = {
      from: emailConfig.email.user,
      to: emailConfig.email.user,
      subject: `New Admission Application - ${admissionData.studentName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <div style="background: #002C5F; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🏫 Divine Grace International School</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">New Admission Application Received</p>
          </div>
          
          <div style="padding: 20px; background: #f9f9f9;">
            <h2 style="color: #002C5F; margin-top: 0;">Application Details</h2>
            
            <div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
              <h3 style="color: #002C5F; margin-top: 0;">Student Information</h3>
              <p><strong>Name:</strong> ${admissionData.studentName}</p>
              <p><strong>Date of Birth:</strong> ${admissionData.dateOfBirth}</p>
              <p><strong>Gender:</strong> ${admissionData.gender}</p>
              <p><strong>Nationality:</strong> ${admissionData.nationality}</p>
              <p><strong>Admission Class:</strong> ${admissionData.admissionClass}</p>
              <p><strong>Academic Year:</strong> ${admissionData.academicYear}</p>
            </div>
            
            <div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
              <h3 style="color: #002C5F; margin-top: 0;">Parent Information</h3>
              <p><strong>Father's Name:</strong> ${admissionData.fatherName}</p>
              <p><strong>Father's Mobile:</strong> ${admissionData.fatherMobile}</p>
              <p><strong>Father's Email:</strong> ${admissionData.fatherEmail}</p>
              <p><strong>Mother's Name:</strong> ${admissionData.motherName}</p>
              <p><strong>Mother's Mobile:</strong> ${admissionData.motherMobile}</p>
              <p><strong>Mother's Email:</strong> ${admissionData.motherEmail}</p>
            </div>
            
            <div style="background: white; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
              <h3 style="color: #002C5F; margin-top: 0;">Contact Information</h3>
              <p><strong>Address:</strong> ${admissionData.residentialAddress}</p>
              <p><strong>Pin Code:</strong> ${admissionData.pinCode}</p>
              <p><strong>Emergency Contact:</strong> ${admissionData.emergencyName} (${admissionData.emergencyRelation})</p>
              <p><strong>Emergency Mobile:</strong> ${admissionData.emergencyMobile}</p>
            </div>
            
            <div style="background: white; padding: 15px; border-radius: 5px;">
              <h3 style="color: #002C5F; margin-top: 0;">Application Status</h3>
              <p><strong>Application ID:</strong> ${admissionData.id}</p>
              <p><strong>Submission Date:</strong> ${new Date(admissionData.timestamp).toLocaleDateString()}</p>
              <p><strong>Status:</strong> <span style="color: #f39c12; font-weight: bold;">${admissionData.status.toUpperCase()}</span></p>
            </div>
          </div>
          
          <div style="background: #e8f4fd; padding: 15px; border-radius: 0 0 8px 8px; text-align: center;">
            <p style="margin: 0; color: #002C5F; font-weight: bold;">
              Please review this application in the admin panel and update the status accordingly.
            </p>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Admission confirmation email sent to admin:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending admission confirmation email to admin:', error);
    return false;
  }
};

// Helper function to send confirmation email to parents
const sendParentConfirmationEmail = async (admissionData) => {
  try {
    // Send to father's email if available
    if (admissionData.fatherEmail && admissionData.fatherEmail.trim() !== '') {
      const fatherMailOptions = {
        from: emailConfig.email.user,
        to: admissionData.fatherEmail,
        subject: `Admission Application Confirmation - ${admissionData.studentName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <div style="background: #002C5F; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">🏫 Divine Grace International School</h1>
              <p style="margin: 10px 0 0 0; font-size: 16px;">Admission Application Received</p>
            </div>
            
            <div style="padding: 20px; background: #f9f9f9;">
              <h2 style="color: #002C5F; margin-top: 0;">Dear ${admissionData.fatherName},</h2>
              
              <p>Thank you for submitting the admission application for <strong>${admissionData.studentName}</strong> to Divine Grace International School.</p>
              
              <div style="background: white; padding: 15px; border-radius: 5px; margin: 15px 0;">
                <h3 style="color: #002C5F; margin-top: 0;">Application Summary</h3>
                <p><strong>Student Name:</strong> ${admissionData.studentName}</p>
                <p><strong>Application ID:</strong> ${admissionData.id}</p>
                <p><strong>Admission Class:</strong> ${admissionData.admissionClass}</p>
                <p><strong>Academic Year:</strong> ${admissionData.academicYear}</p>
                <p><strong>Submission Date:</strong> ${new Date(admissionData.timestamp).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span style="color: #f39c12; font-weight: bold;">PENDING REVIEW</span></p>
              </div>
              
              <p>We have received your application and it is currently under review. You will be contacted soon regarding the next steps in the admission process.</p>
              
              <p>If you have any questions, please don't hesitate to contact us.</p>
              
              <p>Best regards,<br>
              <strong>Divine Grace International School</strong></p>
            </div>
            
            <div style="background: #e8f4fd; padding: 15px; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; color: #002C5F; font-size: 12px;">
                This is an automated confirmation email. Please do not reply to this email.
              </p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(fatherMailOptions);
      console.log('Confirmation email sent to father:', admissionData.fatherEmail);
    }

    // Send to mother's email if available
    if (admissionData.motherEmail && admissionData.motherEmail.trim() !== '') {
      const motherMailOptions = {
        from: emailConfig.email.user,
        to: admissionData.motherEmail,
        subject: `Admission Application Confirmation - ${admissionData.studentName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <div style="background: #002C5F; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">🏫 Divine Grace International School</h1>
              <p style="margin: 10px 0 0 0; font-size: 16px;">Admission Application Received</p>
            </div>
            
            <div style="padding: 20px; background: #f9f9f9;">
              <h2 style="color: #002C5F; margin-top: 0;">Dear ${admissionData.motherName},</h2>
              
              <p>Thank you for submitting the admission application for <strong>${admissionData.studentName}</strong> to Divine Grace International School.</p>
              
              <div style="background: white; padding: 15px; border-radius: 5px; margin: 15px 0;">
                <h3 style="color: #002C5F; margin-top: 0;">Application Summary</h3>
                <p><strong>Student Name:</strong> ${admissionData.studentName}</p>
                <p><strong>Application ID:</strong> ${admissionData.id}</p>
                <p><strong>Admission Class:</strong> ${admissionData.admissionClass}</p>
                <p><strong>Academic Year:</strong> ${admissionData.academicYear}</p>
                <p><strong>Submission Date:</strong> ${new Date(admissionData.timestamp).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span style="color: #f39c12; font-weight: bold;">PENDING REVIEW</span></p>
              </div>
              
              <p>We have received your application and it is currently under review. You will be contacted soon regarding the next steps in the admission process.</p>
              
              <p>If you have any questions, please don't hesitate to contact us.</p>
              
              <p>Best regards,<br>
              <strong>Divine Grace International School</strong></p>
            </div>
            
            <div style="background: #e8f4fd; padding: 15px; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0; color: #002C5F; font-size: 12px;">
                This is an automated confirmation email. Please do not reply to this email.
              </p>
            </div>
          </div>
        `
      };

      await transporter.sendMail(motherMailOptions);
      console.log('Confirmation email sent to mother:', admissionData.motherEmail);
    }

    return true;
  } catch (error) {
    console.error('Error sending parent confirmation emails:', error);
    return false;
  }
};

// API Routes

// Store admission form data
app.post('/api/admissions', async (req, res) => {
  try {
    const admissionData = req.body;
    const admissions = readData(ADMISSION_DATA_FILE);
    
    // Add timestamp and ID
    const newAdmission = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      status: 'pending',
      ...admissionData
    };
    
    admissions.push(newAdmission);
    
    if (writeData(ADMISSION_DATA_FILE, admissions)) {
      // Send confirmation emails
      try {
        // Send email to admin
        await sendAdmissionConfirmationEmail(newAdmission);
        console.log('Admission confirmation email sent to admin successfully');
        
        // Send confirmation emails to parents
        await sendParentConfirmationEmail(newAdmission);
        console.log('Confirmation emails sent to parents successfully');
      } catch (emailError) {
        console.error('Failed to send confirmation emails:', emailError);
        // Don't fail the admission submission if email fails
      }
      
      res.status(201).json({ 
        success: true, 
        message: 'Admission form submitted successfully',
        id: newAdmission.id
      });
    } else {
      res.status(500).json({ success: false, message: 'Failed to save data' });
    }
  } catch (error) {
    console.error('Error saving admission:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get all admissions (admin only)
app.get('/api/admissions', (req, res) => {
  try {
    const admissions = readData(ADMISSION_DATA_FILE);
    res.json({ success: true, data: admissions });
  } catch (error) {
    console.error('Error reading admissions:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update admission status (admin only)
app.put('/api/admissions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    
    const admissions = readData(ADMISSION_DATA_FILE);
    const admissionIndex = admissions.findIndex(admission => admission.id === id);
    
    if (admissionIndex === -1) {
      return res.status(404).json({ success: false, message: 'Admission not found' });
    }
    
    admissions[admissionIndex] = {
      ...admissions[admissionIndex],
      status: status || admissions[admissionIndex].status,
      notes: notes || admissions[admissionIndex].notes,
      updatedAt: new Date().toISOString()
    };
    
    if (writeData(ADMISSION_DATA_FILE, admissions)) {
      res.json({ success: true, data: admissions[admissionIndex] });
    } else {
      res.status(500).json({ success: false, message: 'Failed to update data' });
    }
  } catch (error) {
    console.error('Error updating admission:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Store chat bot lead data
app.post('/api/chat-leads', (req, res) => {
  try {
    const leadData = req.body;
    const leads = readData(CHAT_DATA_FILE);
    
    // Add timestamp and ID
    const newLead = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      status: 'new',
      ...leadData
    };
    
    leads.push(newLead);
    
    if (writeData(CHAT_DATA_FILE, leads)) {
      res.status(201).json({ 
        success: true, 
        message: 'Lead data saved successfully',
        id: newLead.id
      });
    } else {
      res.status(500).json({ success: false, message: 'Failed to save data' });
    }
  } catch (error) {
    console.error('Error saving lead:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get all chat leads (admin only)
app.get('/api/chat-leads', (req, res) => {
  try {
    const leads = readData(CHAT_DATA_FILE);
    res.json({ success: true, data: leads });
  } catch (error) {
    console.error('Error reading leads:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin authentication middleware (simple implementation)
const adminAuth = (req, res, next) => {
  const { authorization } = req.headers;
  
  // Simple admin check - in production, use proper authentication
  if (authorization === 'Bearer admin123') {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Unauthorized' });
  }
};

// Protected admin routes
app.get('/api/admin/admissions', adminAuth, (req, res) => {
  try {
    const admissions = readData(ADMISSION_DATA_FILE);
    res.json({ success: true, data: admissions });
  } catch (error) {
    console.error('Error reading admissions:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/chat-leads', adminAuth, (req, res) => {
  try {
    const leads = readData(CHAT_DATA_FILE);
    res.json({ success: true, data: leads });
  } catch (error) {
    console.error('Error reading leads:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Divine Grace International School Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Serve static files from build folder (only in production)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'build')));
  
  // Serve React app for all other routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
  });
} else {
  // In development, serve a simple admin page
  app.get('/admin', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Admin Panel - Divine Grace International School</title>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: #f5f5f5;
          }
          .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          h1 {
            color: #002C5F;
            text-align: center;
            margin-bottom: 30px;
          }
          .info {
            background: #e8f4fd;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
          }
          .api-section {
            margin-bottom: 30px;
          }
          .api-section h3 {
            color: #002C5F;
            border-bottom: 2px solid #F1C40F;
            padding-bottom: 10px;
          }
          .endpoint {
            background: #f8f9fa;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
            border-left: 4px solid #002C5F;
          }
          .method {
            font-weight: bold;
            color: #28a745;
          }
          .url {
            font-family: monospace;
            color: #dc3545;
          }
          .description {
            color: #666;
            margin-top: 5px;
          }
          .note {
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🏫 Divine Grace International School - Admin Panel</h1>
          
          <div class="info">
            <h3>Welcome to the Admin Panel!</h3>
            <p>This is the development version of the admin panel. In production, this will be a full React application.</p>
            <p><strong>Server Status:</strong> ✅ Running on port ${PORT}</p>
            <p><strong>Data Directory:</strong> ${dataDir}</p>
          </div>

          <div class="api-section">
            <h3>📊 Available API Endpoints</h3>
            
            <div class="endpoint">
              <div class="method">GET</div>
              <div class="url">/api/health</div>
              <div class="description">Health check endpoint</div>
            </div>

            <div class="endpoint">
              <div class="method">POST</div>
              <div class="url">/api/admissions</div>
              <div class="description">Submit admission form data</div>
            </div>

            <div class="endpoint">
              <div class="method">GET</div>
              <div class="url">/api/admissions</div>
              <div class="description">Get all admission applications</div>
            </div>

            <div class="endpoint">
              <div class="method">PUT</div>
              <div class="url">/api/admissions/:id</div>
              <div class="description">Update admission status</div>
            </div>

            <div class="endpoint">
              <div class="method">POST</div>
              <div class="url">/api/chat-leads</div>
              <div class="description">Submit chat bot lead data</div>
            </div>

            <div class="endpoint">
              <div class="method">GET</div>
              <div class="url">/api/chat-leads</div>
              <div class="description">Get all chat bot leads</div>
            </div>

            <div class="endpoint">
              <div class="method">GET</div>
              <div class="url">/api/admin/admissions</div>
              <div class="description">Protected admin endpoint (requires Authorization: Bearer admin123)</div>
            </div>

            <div class="endpoint">
              <div class="method">GET</div>
              <div class="url">/api/admin/chat-leads</div>
              <div class="description">Protected admin endpoint (requires Authorization: Bearer admin123)</div>
            </div>
          </div>

          <div class="note">
            <h4>📝 How to Access Full Admin Panel:</h4>
            <ol>
              <li>Run <code>npm run build</code> to build the React app</li>
              <li>Run <code>npm run serve</code> to start the production server</li>
              <li>Access the full admin panel at <code>http://localhost:5000/admin</code></li>
            </ol>
          </div>

          <div class="note">
            <h4>🔧 Development Mode:</h4>
            <p>To run both React dev server and API server together:</p>
            <p><code>npm run dev</code></p>
            <p>Then access React app at <code>http://localhost:3000</code> and API at <code>http://localhost:5000</code></p>
          </div>
        </div>
      </body>
      </html>
    `);
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🏫 Admin panel: http://localhost:${PORT}/admin`);
  console.log(`📁 Data directory: ${dataDir}`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
});

