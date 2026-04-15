const express = require('express');
const router = express.Router();
const { sendEmail } = require('./mailer');
app.use(express.json());

router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  try {
    await sendEmail(email, `Contact Form: ${name}`, message);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email' });
  }
});
app.use('/api', router);