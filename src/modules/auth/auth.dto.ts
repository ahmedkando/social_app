// DTO >> data to object
import z from "zod";
import { signupSchema } from "./auth.validation";

// interfaces , class , types >> noun >> !verb


export type SignupDTO = z.infer<typeof signupSchema>;


export interface LoginDTO {
    email: string;
    password: string;

}
export interface ResetPasswordDTO {
    email: string;
    otp:string;
    newPassword:string;
}
export interface SendOTPDTO {
    email:string;
}
export interface VerifyAccountDTO {
    otp: string;
    email: string;
};
