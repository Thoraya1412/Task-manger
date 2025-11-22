import { User } from "../interface/user.interface";

//for example only, not work right now
declare module "express" {
  interface Request {
    user?: UserToken;
    userId?: string; 
  }
}

export {};