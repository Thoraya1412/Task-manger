import { Request, Response } from "express";
import User from "../../model/user.models";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { jwtService } from "../../services/jwt.services";
import crypto from "crypto";
import nodemailer from "nodemailer";
dotenv.config();

export const signIn = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  // to search user from email
  console.log(email, password);
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "email not found" });
  }
  
  // to be done for email
  // if(!user.isEmailVerified){
  //   return res.status(404).json({message:"please check you email firstly"})
  // }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(404).json({ message: "wrong password" });
  }
  const token = jwtService.createToken({
    
    email: user.email,
  });

  res.cookie("token", token, {
    maxAge: 1000 * 60 * 60 * 24 * 2,
    httpOnly: true,
  });

  // تسجيل الدخول ناجح
  res.json({
        message: "Login successful",
      token,
  userId: user._id, // ✅ أضف هذا
  user: {
    name: user.name,
    email: user.email,

  }});
  
};
// export const loginUser = async (req: Request, res: Response) => {
//   const {password } = req.body;

//   const user = await
//   User.findOne({ password });
//   if (!user) return res.status(400).json({ message: "do not found password   " });

//   // التحقق من التفعيل
//   if (!user.isEmailVerified) {
//     return res
//       .status(403)
//       .json({ message: "Please activate your account via email." });
//   }

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ message: " password error" });

//   const token = jwtService.createToken({ id: user._id, email: user.email });
//   res.json({ message: "You have successfully logged in", token });
// };
//   نقارن كلمة المرور مباشرة
// if (user.password !== password) {
//   return res.status(401).json({ message: "Invalid password" });
// }  // to do token
// const token = Jwt.sign(
//   { id: user._id, email: user.email },
//   process.env.secretKey!,
//   { expiresIn: "1h" }
// );
