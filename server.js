
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// For image/file uploads (if you want)
const upload = multer({ dest: 'uploads/' });

// ✅ Email setup — use your Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'muzamilalibaloch56@gmail.com',   // ⚠️ apna Gmail yahan likho
    pass: 'vbby jcfl olwt iphc'      // ⚠️ Gmail app password yahan likho
  }
});

// Test route
app.get('/', (req, res) => {
  res.send('Muzamil Backend is running ✅');
});

// 💌 Contact form route
app.post('/api/contact', upload.none(), async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, msg: 'Missing fields' });
  }

  // Email content
  const mailOptions = {
    from: email,
    to: 'muzamilalibaloch56@gmail.com',  // ⚠️ same Gmail yahan bhi likho
    subject: `New Portfolio Message from ${name}`,
    text: `
From: ${name}
Email: ${email}
Message:
${message}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, msg: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, msg: 'Failed to send email' });
  }
});

// Server start
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
