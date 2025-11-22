
export interface User{
  name: string,
  email: string,
  password: string,
  role: 'admin' | 'user',
  createdAt: Date,
   isAdmin?: boolean; // لو عندك أدوار
  isEmailVerified?: boolean;
  resetPasswordToken?: string ;
  resetPasswordExpires?: Date|Number ;
}
export enum Role {
  User = "user",
  Admin = "admin",
  SuperAdmin = "superadmin",
}
export interface UserPayload {
  id: string;
  email: string;
  role: string;
}