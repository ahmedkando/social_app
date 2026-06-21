import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

export interface AuthRequest extends Request {
    userId?: string;
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader || Array.isArray(authHeader)) {
            return res.sendStatus(401);
        }
        const auth = authHeader as string;
        if (!auth.startsWith("Bearer ")) {
            return res.sendStatus(401);
        }
        const token = auth.split(" ")[1];
        if (!token) {
            return res.sendStatus(401);
        }
        const payload = jwt.verify(token, JWT_SECRET) as any;
        (req as AuthRequest).userId = payload.userId;
        next();
    } catch (err) {
        return res.sendStatus(401);
    }
};

export const signToken = (payload: object) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
};
