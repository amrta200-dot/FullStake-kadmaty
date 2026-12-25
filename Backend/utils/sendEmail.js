import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const emailUser = process.env.EMAIL_USER?.replace(/['"]/g, "").trim();

const emailPassword = process.env.EMAIL_PASSWORD?.replace(/['"]/g, "").replace(/\s/g, "").trim();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: emailUser,
        pass: emailPassword
    }
});

const sendEmail = async (to, subject, code) => {
    const info = await transporter.sendMail({
        from: emailUser,
        to,
        subject,
        html: `
            <h2>Taskora Verification</h2>
            <p>Your verification code is:</p>
            <h1>${code}</h1>
            <p>This code expires in 10 minutes.</p>
        `
    });

    console.log("Email sent:", info.messageId);
};

export default sendEmail;