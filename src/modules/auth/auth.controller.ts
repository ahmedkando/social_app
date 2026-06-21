import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';

import authService from './auth.service';
import { isValid } from '../../middleware';
import { signupSchema } from './auth.validation';

const router = Router();


//signup


router.post('/signup', isValid(signupSchema), async (req: Request, res: Response, next: NextFunction) => {

    //service logic for signup
    const createUser = await authService.signup(req.body);
    //send response
    return res.status(201).json({
        message: "user created successfully",
        data: { createUser },
        success: true,
    });
});

router.post('/verify-account',
    async (req: Request, res: Response, next: NextFunction) => {

        //service logic for signup
        await authService.verifyAccount(req.body);
        //send response
        return res.status(200).json({
            message: "user verified successfully",
            success: true,
        });
    });

router.post('/send-otp',
    async (req: Request, res: Response, next: NextFunction) => {

        //service logic for signup
        await authService.sendOTP(req.body);
        //send response
        return res.status(200).json({
            message: "resend otp successfully",
            success: true,
        });
    });

router.patch('/resend-password',
    async (req: Request, res: Response, next: NextFunction) => {

        //service logic for signup
        await authService.resetPassword(req.body);
        //send response
        return res.status(200).json({
            message: "reset password successfully",
            success: true,
        });
    });
router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    const data = await authService.login(req.body);

    return res.status(200).json({
        message: "login successful",
        data,
        success: true,
    });
});
export default router;
