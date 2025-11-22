import express from "express";
import { signIn } from "../../handlers/user/sign.user.handlers";
import { registerUser } from "../../handlers/user/register.user.handlers";
import { signOut } from "../../handlers/user/singout.handlers";
import { verifyEmail } from "../../Verify/handlers/verifyEmail";
// import { forgotPassword } from "../../handlers/user/forgetpassword";
// import { resetPassword } from "../../handlers/user/resetPassword";

export const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", signIn);
authRouter.get("/logout", signOut);
authRouter.get("/verify/:email/:token", verifyEmail);
// authRouter.post("/forgot-password", forgotPassword);
// authRouter.post("/reset-password/:token", resetPassword);
