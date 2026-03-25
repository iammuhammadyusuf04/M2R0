require('dotenv').config();
const nodemailer = require('nodemailer');

const testEmail = async () => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: process.env.EMAIL_PORT,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        console.log("Ulanmoqda...");
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: "Test Xabar",
            text: "Serveringiz xatlar j'onatishi ishlayapti!"
        });
        console.log("SUCCESS! Xat junatildi: " + info.messageId);
    } catch (err) {
        console.error("XATOLIK: ", err.message);
    }
}
testEmail();
