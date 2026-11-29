const nodemailer = require('nodemailer');

require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
});

async function sendContactNotification(message) {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD || !process.env.CONTACT_EMAIL) {
        return false;
    }

    await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL,
        replyTo: message.email,
        subject: `Portfolio Inquiry: ${message.subject}`,
        text: [
            'You have received a new message from your portfolio.',
            '',
            `Name: ${message.name}`,
            `Email: ${message.email}`,
            `Subject: ${message.subject}`,
            '',
            'Message:',
            message.message
        ].join('\n')
    });

    return true;
}

module.exports = { sendContactNotification };