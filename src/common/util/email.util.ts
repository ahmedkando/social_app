import nodemailer from "nodemailer";
import { SEND_MAIL_PASS, SEND_MAIL_USER } from "../../config";
import { MailOptions } from "nodemailer/lib/stream-transport";






    export const nodemailerProvider = new NodeMailerProvider({
        service: "gmail",
        host: " smtp.gmail.com",
        port: 587,
        auth: {
            user: SEND_MAIL_USER,
            pass: SEND_MAIL_PASS,
        },



    });

    /* await transporter.sendMail({
         from :'"social app"<ahmedkandeel2000@gmail.com>',
         to ,
         subject,
         html,
     })*/

}