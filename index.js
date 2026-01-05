require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'InnVox API Server Running' });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, service } = req.body;

    // Validate input
    if (!name || !email || !phone || !service) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Email to client (InnVox)
    const clientEmail = await resend.emails.send({
      from: 'InnVox Contact Form <noreply@innvox.in>',
      to: process.env.CLIENT_EMAIL,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa; border-radius: 8px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">New Contact Form Submission</h2>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin-top: 0; color: #1f2937;">Contact Details</h3>
            
            <div style="margin: 15px 0;">
              <strong style="color: #4b5563;">Name:</strong>
              <p style="margin: 5px 0; color: #1f2937;">${name}</p>
            </div>
            
            <div style="margin: 15px 0;">
              <strong style="color: #4b5563;">Email:</strong>
              <p style="margin: 5px 0; color: #1f2937;">${email}</p>
            </div>
            
            <div style="margin: 15px 0;">
              <strong style="color: #4b5563;">Phone:</strong>
              <p style="margin: 5px 0; color: #1f2937;">${phone}</p>
            </div>
            
            <div style="margin: 15px 0;">
              <strong style="color: #4b5563;">Service Interested In:</strong>
              <p style="margin: 5px 0; color: #1f2937;">${service}</p>
            </div>
          </div>
          
          <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
            This email was sent from the InnVox contact form.
          </p>
        </div>
      `
    });

    // Auto-reply email to user
    const userEmail = await resend.emails.send({
      from: 'InnVox <noreply@innvox.in>',
      to: email,
      subject: 'Thank you for contacting InnVox',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa; border-radius: 8px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2563eb; margin: 0;">
              <span style="color: #2563eb;">INN</span>VOX
            </h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #1f2937; margin-top: 0;">Thank You for Reaching Out!</h2>
            
            <p style="color: #4b5563; line-height: 1.6; font-size: 16px;">
              Hi ${name},
            </p>
            
            <p style="color: #4b5563; line-height: 1.6; font-size: 16px;">
              We've received your inquiry about <strong>${service}</strong> and our team will get back to you within 24 hours.
            </p>
            
            <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563eb;">
              <h3 style="color: #1e40af; margin-top: 0; font-size: 18px;">Your Submission Details:</h3>
              <ul style="color: #1f2937; line-height: 1.8; padding-left: 20px;">
                <li><strong>Name:</strong> ${name}</li>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Phone:</strong> ${phone}</li>
                <li><strong>Service:</strong> ${service}</li>
              </ul>
            </div>
            
            <p style="color: #4b5563; line-height: 1.6; font-size: 16px;">
              In the meantime, feel free to explore our services or reach out directly at:
            </p>
            
            <ul style="color: #4b5563; line-height: 1.8; list-style: none; padding-left: 0;">
              <li>📧 Email: <a href="mailto:connect@innvox.in" style="color: #2563eb;">connect@innvox.in</a></li>
              <li>📱 Phone: +91 9939 711942</li>
              <li>📍 Location: New Delhi, India</li>
            </ul>
          </div>
          
          <div style="text-align: center; padding: 20px; color: #6b7280; font-size: 14px;">
            <p style="margin: 5px 0;">Experience Digital Evolution</p>
            <p style="margin: 5px 0;">© 2025 InnVox Inc. All rights reserved.</p>
          </div>
        </div>
      `
    });

    console.log('Emails sent:', { clientEmail, userEmail });

    res.json({
      success: true,
      message: 'Form submitted successfully! Check your email for confirmation.'
    });

  } catch (error) {
    console.error('Error sending emails:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send emails. Please try again later.'
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📧 Resend API configured`);
  console.log(`🌐 Frontend URL: ${process.env.FRONTEND_URL}`);
});
