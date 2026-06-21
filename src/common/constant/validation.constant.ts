import { SYS_GENDER } from "../../common";
import z from "zod";

export const generalFields={
    email:z.email({message:"email is required"}),
    gender:z.enum(SYS_GENDER,{message:"gender is required"}).optional(),
    password:z
    .string()
    .regex(
        /^(?=.*[a-z])(?=.*[A-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    userName:z.string({message:"user name is required"}).min(2).max(20),
    phoneNumber:z.string().regex(/^(00201|\+201 |01)[0-25](1) [0-9](8)$/),
}