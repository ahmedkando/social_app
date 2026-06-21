//single tone design pattern for auth service
import { LoginDTO, SignupDTO , VerifyAccountDTO ,ResetPasswordDTO, SendOTPDTO} from "./auth.dto";
import { UserRepositry } from "../../DB/models/user/user.repository";
import { ConflictException,BadRequestException,NotFoundException } from "../../common";
import { compare, hash } from "../../common/util/bcrypt.util";
import { encryption } from "../../common/util/crypto.util";
import { generateOTP } from "../../common/util/otp.util";
import { setIntoCache,getFromCache ,deleteFromCache} from "../../DB/redis.service";
import { IMailProvider } from "../../common/email/mail.interface";
import { nodemailerProvider } from "../../common/email/nodemailer/init";
import { signToken } from "../../middleware/authentication.middleware";

class AuthService{
  


    constructor(  private userRepositry:UserRepositry,private mailProvider:IMailProvider) {
        this.userRepositry = new UserRepositry();
        this.mailProvider = mailProvider;
    }

    async signup(signupDTO: SignupDTO) {
        const {email} = signupDTO;
        // check user existense
        const userExist = await this.userRepositry.getOne({email});
        if(userExist) throw new ConflictException("user already exist");
        
        // hash password
        signupDTO.password = await hash(signupDTO.password);        
        // encryption phone number 
        if(signupDTO.phoneNumber){
            signupDTO.phoneNumber = encryption(signupDTO.phoneNumber);
        }
        // send otp 
        const otp = generateOTP();
        // send email

        await this.mailProvider.send(
            signupDTO.email,
            "confirm email",
            `<p> your otp to verify account is ${otp}<p>`,
        );

       /* await sendEmail({
            to:signupDTO.email,
            subject:"confirm email",
            html:`<p> your otp to verify account is ${otp}<p>`,
        })*/


        // svae otp into cash ttl
        await setIntoCache(signupDTO.email, otp, 3*60);

        // create user into redis
        
        return await this.userRepositry.create(signupDTO);
    }
    
   async verifyAccount(verifyAccountDTO: VerifyAccountDTO){
        //get user data from cache >> null>>
        const userData = await getFromCache(verifyAccountDTO.email);
        if(!userData) throw new NotFoundException("user not found");

        const otp = await getFromCache(`${verifyAccountDTO.email}:otp`);
        if(!otp) throw new BadRequestException("expire otp");
        if(otp !=verifyAccountDTO.otp){
            throw new BadRequestException("invalid exception");
        }
        await this.userRepositry.create(JSON.parse(userData));
        await deleteFromCache(`${verifyAccountDTO.email}:otp`);
        await deleteFromCache(`${verifyAccountDTO.email}`);




    }
    async sendOTP(sendOTPDTO: SendOTPDTO){
        const userExistIntoDB = await this.userRepositry.getOne({email:sendOTPDTO.email});

        const userExistIntoCache= await getFromCache(sendOTPDTO.email);
        if(!userExistIntoDB && !userExistIntoCache) throw new NotFoundException("user not found");

        const otpExist = await getFromCache(`${sendOTPDTO.email}:otp`);
        if(otpExist) throw new BadRequestException("a;ready have valid otp");
        const otp = generateOTP();

        await this.mailProvider.send(
            sendOTPDTO.email,
            "re-send otp",
            `<p> your otp is ${otp}<p>`
        );
        await setIntoCache(`${sendOTPDTO.email}:otp`, otp, 3*60);


    }
    async resetPassword(resetPasswordDTO: ResetPasswordDTO){
        const userExist = await this.userRepositry.getOne({email:resetPasswordDTO.email});
        if(!userExist){
            throw new NotFoundException("user not found");
        }
        const otp = await getFromCache(`${resetPasswordDTO.email}:otp`);
        if(otp != resetPasswordDTO.otp){
            throw new BadRequestException("invalid otp");
        }    
        resetPasswordDTO.newPassword=await hash(resetPasswordDTO.newPassword);
        
        this.userRepositry.updateOne({email:resetPasswordDTO.email},{password:resetPasswordDTO.newPassword});

    }

    async login(loginDTO: LoginDTO){
        
        const userExist =await this.userRepositry.getOne({email:loginDTO.email});

        if(!userExist) throw new NotFoundException("user not found");

        const isMatch = await compare(loginDTO.password,userExist.password);
        if(!isMatch) throw new BadRequestException("invalid credetials ");

        const token = signToken({ userId: userExist._id.toString(), email: userExist.email });

        return {
            userId:userExist._id,
            email:userExist.email,
            token,
        };

    }

}

export default new AuthService(new UserRepositry(), nodemailerProvider); 