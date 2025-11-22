import fs from "fs/promises";
import path from "path";
import nodemailer from "nodemailer";
import { MailOptions } from "nodemailer/lib/json-transport";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmail(options: { to: string; subject: string; html: string }) {
  const mailOptions: MailOptions = {
    from: process.env.EMAIL_USER,
    ...options,
  };
  const info = await transporter.sendMail(mailOptions);
  console.log("📩 Email sent to:", info.accepted);
}

async function sendEmailVerificationLink(email: string, token: string) {
  const url = `http://localhost:5000/api/auth/verify/${email}/${token}`;

  const templatePath = path.join(__dirname, "../../src/front/email.templates.html");
  console.log("✅ Looking for template at:", templatePath);

  try {
    let emailTemplate = await fs.readFile(templatePath, "utf-8");
    emailTemplate = emailTemplate.replace("{url}", url);

    await sendEmail({
      to: email,
      subject: "Email Verification",
      html: emailTemplate,
    });
  } catch (err) {
    console.error(" Error reading email template:", err);
    throw err;
  }
}

export const emailService = {
  sendEmail,
  sendEmailVerificationLink,
};
