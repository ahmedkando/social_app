import { LoginDTO, SignupDTO, ForgetPasswordDTO, SendOTPDTO } from "./auth.dto";
declare class AuthService {
    constructor();
    signup(signupDTO: SignupDTO): void;
    login(loginDTO: LoginDTO): void;
    forgetPassword(forgetPasswordDTO: ForgetPasswordDTO): void;
    sendOTP(sendOTPDTO: SendOTPDTO): void;
    verifyAccount(): void;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map