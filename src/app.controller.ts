
import express from 'express';
import { authRouter , postRouter,commnentRouter, userRouter } from './modules';
import type {Request, Response, NextFunction} from 'express';
import { BadRequestException } from "./common";
import { connectToDB } from './DB/connection';



export function bootstrap() {

  

    const app = express();
    const port = 3000;
    connectToDB();


    app.use(express.json());

    //routing 

    app.use('/auth', authRouter);
    app.use('/post', postRouter);
    app.use('/comment', commnentRouter);
    app.use('/user', userRouter);


    app.use((error:Error, req:Request, res:Response, next:NextFunction)=>{

        return res.status((error.cause as number )|| 500).json({
            message:error.message,
            details:error instanceof BadRequestException ? error.details : undefined,
            success:false,
        })

    });

    app.listen(port ,()=> {
        console.log(`Server is running on port ${port}`);
    });
}