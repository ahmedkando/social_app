import { Types } from "mongoose";
import { Router, Request, Response, NextFunction } from "express";
import postService from "./post.service";
import { createPostSchema } from "./post.dto";
import { isValid } from "../../middleware";
import { commnentRouter } from "..";
import { requireAuth, AuthRequest } from "../../middleware/authentication.middleware";

const router = Router();
// mount comment routes under a post
router.use("/:postId/comment", commnentRouter);

router.post(
    '/',
    requireAuth,
    isValid(createPostSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        const userId = (req as AuthRequest).userId as string;
        const createPost = await postService.create(
            req.body,
            new Types.ObjectId(userId)
        );
        return res.status(201).json({ message: "Post created successfully", data: createPost, success: true });
    });

router.get('/', async (req: Request, res: Response) => {
    const posts = await postService.getAll(req.query);
    return res.status(200).json({ success: true, data: posts });
});

router.get('/:id', async (req: Request, res: Response) => {
    const postId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const post = await postService.getOne(new Types.ObjectId(String(postId)));
    if (!post) return res.sendStatus(404);
    return res.status(200).json({ success: true, data: post });
});

router.put('/:id', requireAuth, async (req: Request, res: Response) => {
    const idForUpdate = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updated = await postService.update(new Types.ObjectId(String(idForUpdate)), req.body);
    return res.status(200).json({ success: true, data: updated });
});

router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
    const idForDelete = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await postService.delete(new Types.ObjectId(String(idForDelete)));
    return res.sendStatus(204);
});

router.delete('/:id/hard', requireAuth, async (req: Request, res: Response) => {
    const idForHard = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await postService.hardDelete(new Types.ObjectId(String(idForHard)));
    return res.sendStatus(204);
});

router.post('/reaction', requireAuth, async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).userId as string;
    await postService.addReaction(req.body, new Types.ObjectId(userId));
    return res.sendStatus(200);
});

export default router;