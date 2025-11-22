import Jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../../model/user.models";
import { Request, Response } from "express";
dotenv.config();

export const verifyEmail = async (req: Request, res: Response) => {
  const { email, token } = req.params;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "user not found" });

    // // cheack if token are done in databasse
    // if(user.verificationToken!==token){
    //   return res.status(400).json({message:"Invalid verification link"})
    // };

    // cheack if token are done

    const payload = Jwt.verify(token, process.env.secretKey!) as {
      id: string;
      email: string;
    };
    if (email !== payload.email) {
      return res.json({ msg: "email not matched token" });
    }
    // if email is already activated
    if (user.isEmailVerified) {
      return res.status(400).json({ message: "email is already activated" });
    }

    // تفعيل الحساب
    user.isEmailVerified = true;

    await user.save();
    // return res.redirect('http://localhost:3000/verify-success')
    return res.json({ message: " email is done" });
  } catch (err) {
    res.status(400).json({ message: "url not done" });
  }
};
