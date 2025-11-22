import User from "../../model/user.models";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";
import { emailService } from "../../services/email.services";
import { Role } from "../../interface/user.interface";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name,email , password } = req.body;

    // التحقق لو الإيميل موجود بالفعل
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // تشفير الباسورد
    const hashedPassword = await bcrypt.hash(password, 10);

    // إنشاء المستخدم الجديد (مع عدم تأكيد الإيميل)
    const newUser = new User({
      name,
      email ,
      isEmailVerified: false,
    password: hashedPassword ,
      role:Role.User
    });

    // إنشاء توكن للتحقق من البريد الإلكتروني (صلاحية يومين)
    const verificationToken = Jwt.sign(
      { email: newUser.email },
      process.env.secretKey!,
      { expiresIn: "2d" }
    );

    // إرسال رابط التحقق
    await emailService.sendEmailVerificationLink(
      newUser.email,
      verificationToken
    );

     // حفظ المستخدم أولًا
    await newUser.save();


    res.json({
      message: "Registered successfully, please verify your email",
      user: newUser,
    });
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "An error occurred during registration" });
  }
};
