import jwt from "jsonwebtoken";
import { RequestHandler } from "express";
import { User } from "../interface/user.interface";

export const isAuthenticated: RequestHandler = (req, res, next) => {
  const { token } = req.cookies || req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    req.user = <User>jwt.verify(token, process.env.secretKey!);
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized, please login" });
  }
};
