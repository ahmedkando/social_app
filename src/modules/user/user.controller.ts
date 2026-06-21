import { Router, Request, Response } from "express";
import userService from "./user.service";
import { Types } from "mongoose";
import { requireAuth } from "../../middleware/authentication.middleware";

const router = Router();

router.post('/', async (req: Request, res: Response) => {
    const user = await userService.create(req.body);
    return res.status(201).json({ success: true, data: user });
});

router.get('/', async (req: Request, res: Response) => {
    const users = await userService.getAll(req.query);
    return res.status(200).json({ success: true, data: users });
});

router.get('/:id', async (req: Request, res: Response) => {
    const user = await userService.getOne(new Types.ObjectId(req.params.id));
    if(!user) return res.sendStatus(404);
    return res.status(200).json({ success: true, data: user });
});

router.put('/:id', requireAuth, async (req: Request, res: Response) => {
    const updated = await userService.update(new Types.ObjectId(req.params.id), req.body);
    return res.status(200).json({ success: true, data: updated });
});

router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
    await userService.delete(new Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});

router.delete('/:id/hard', requireAuth, async (req: Request, res: Response) => {
    await userService.hardDelete(new Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});

export default router;
