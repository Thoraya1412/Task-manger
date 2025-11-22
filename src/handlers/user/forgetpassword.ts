// import { Request, Response } from "express";
// import User from "../../model/user.models";
// import dotenv from "dotenv";
// import bcrypt from "bcrypt";
// import { jwtService } from "../../services/jwt.services";
// import crypto from "crypto";
// import nodemailer from "nodemailer";
// import { Ngrok } from "ngrok";



// export const forgotPassword = async (req:Request, res:Response) => {
//   const { email } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

//     // إنشاء رمز فريد
//     const token = crypto.randomBytes(32).toString("hex");
//     user.resetPasswordToken = token;
//     user.resetPasswordExpires = Date.now() + 3600000; // ساعة واحدة
//     await user.save();

//     // إعداد الإيميل
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const resetLink = `  https://haziest-chimbly-lauran.ngrok-free.dev/reset-password/${token}`;

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: user.email,
//       subject: "إعادة تعيين كلمة المرور",
//       html: `<p>اضغطي على الرابط التالي لإعادة تعيين كلمة المرور:</p>
//              <a href="${resetLink}">${resetLink}</a>`,
//     });

//     res.json({ message: "تم إرسال رابط إعادة تعيين كلمة المرور إلى البريد الإلكتروني" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "حدث خطأ أثناء الإرسال" });
//   }
// };
