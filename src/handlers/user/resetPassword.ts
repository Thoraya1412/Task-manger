// import { Request, Response } from "express";
// import User from "../../model/user.models";
// import bcrypt from "bcrypt";

// export const resetPassword = async (req:Request, res:Response) => {
//   const { token } = req.params;
//   const { password } = req.body;

//   try {
//     const user = await User.findOne({
//       resetPasswordToken: token,
//       resetPasswordExpires: { $gt: Date.now() },
//     });

//     if (!user)
//       return res.status(400).json({ message: "الرمز غير صالح أو منتهي الصلاحية" });

//     const hashed = await bcrypt.hash(password, 10);
//     user.password = hashed;
//     user.resetPasswordToken = undefined;
//     user.resetPasswordExpires = undefined;
//     await user.save();

//     res.json({ message: "تم تحديث كلمة المرور بنجاح ✅" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "حدث خطأ أثناء إعادة التعيين" });
//   }
// };
