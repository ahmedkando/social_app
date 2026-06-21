import nodemailer, { Transporter } from "nodemailer";
import { IMailProvider } from "../mail.interface";
import { SEND_MAIL_PASS, SEND_MAIL_USER } from "../../../config";

export class NodemailerProvider implements IMailProvider {
    private transporter: Transporter;
    private fromEmail: string;

    constructor() {
        this.fromEmail = SEND_MAIL_USER || "no-reply@social-app.local";
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: SEND_MAIL_USER,
                pass: SEND_MAIL_PASS,
            },
        });
    }

    async send(to: string, subject: string, body: string): Promise<void> {
        await this.transporter.sendMail({
            from: this.fromEmail,
            to,
            subject,
            html: body,
        });
    }
}
