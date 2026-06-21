export interface SignupDTO {
    email: string;
    password: string;
    phoneNumber?: string;
    userName: string;
    salary: number;
    DOB: Date;
}
export interface LoginDTO {
    email: string;
    password: string;
}
export interface ForgetPasswordDTO {
    email: string;
}
export interface SendOTPDTO {
    phoneNumber: string;
}
//# sourceMappingURL=auth.dto.d.ts.map