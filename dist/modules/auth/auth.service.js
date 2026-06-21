"use strict";
//single tone design pattern for auth service
Object.defineProperty(exports, "__esModule", { value: true });
class AuthService {
    constructor() { }
    signup(signupDTO) {
        // check user existense
        // hash password
        // encryption phone number 
        // send otp 
        // send email
        // create user into redis
    }
    login(loginDTO) { }
    forgetPassword(forgetPasswordDTO) { }
    sendOTP(sendOTPDTO) { }
    verifyAccount() {
        //remove redis
        //create into DB
    }
}
exports.default = new AuthService();
//# sourceMappingURL=auth.service.js.map