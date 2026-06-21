import { Types } from "mongoose";
import { Router, Request, Response } from "express";
import commentService from "./commnet.service";
import { addReaction } from "../../common/service/add-raection.service";
import { commnetRepo } from "../../DB/models/comment/comment.repository";
import { requireAuth, AuthRequest } from "../../middleware/authentication.middleware";

const router = Router();

router.post('/:postId', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    const created = await commentService.create(req.body, req.params, new Types.ObjectId(userId));
    return res.status(201).json({ success: true, data: created });
});

router.get('/:postId', async (req: Request, res: Response) => {
    const commnets = await commentService.getAll(req.params);
    return res.status(200).json({ success: true, data: commnets });
});

router.get('/:postId/:id', async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const comment = await commentService.getOne(new Types.ObjectId(String(id)));
    if(!comment) return res.sendStatus(404);
    return res.status(200).json({ success: true, data: comment });
});

router.put('/:postId/:id', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    const idForUpdate = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = await commentService.update(new Types.ObjectId(String(idForUpdate)), req.body, new Types.ObjectId(userId));
    return res.status(200).json({ success: true, data: updated });
});

router.delete('/:postId/:id', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    const idForDelete = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await commentService.delete(new Types.ObjectId(String(idForDelete)), new Types.ObjectId(userId));
    return res.sendStatus(204);
});

router.delete('/:postId/:id/hard', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    const idForHard = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await commentService.hardDelete(new Types.ObjectId(String(idForHard)), new Types.ObjectId(userId));
    return res.sendStatus(204);
});

router.post('/:postId/:id/reaction', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    await addReaction(req.body, new Types.ObjectId(userId), commnetRepo);
    return res.sendStatus(204);
});

export default router;
