const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();


export const transporter = nodemailer.createTransport({
service: 'gmail',
auth: {
user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS
}
});

export function sendEmail(to, subject, text) {
return transporter.sendMail({
to: 'imumair623@gmail.com',
subject:subject,
text:text,
});
}