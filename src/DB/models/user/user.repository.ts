import { AbstractRepository } from "../../abstract.repository";
import { IUser } from "../../../common";
import { User } from "./user.model";
import { Post } from "../post/post.model";
import { Comment } from "../comment/comment.model";
import { UserReaction } from "../user-reaction/user-reaction.model";


export class UserRepositry extends AbstractRepository<IUser>{
    constructor() {
        super(User);
    }

    public async deleteOne(filter:any){
        const user = await this.getOne(filter as any);
        if(!user) return null;
        await super.deleteOne({ _id: user._id } as any);
        // cascade: mark user's posts, comments, reactions as deleted
        await Post.updateMany({ userId: user._id }, { $set: { isDeleted: true, deletedAt: new Date() } });
        await Comment.updateMany({ userId: user._id }, { $set: { isDeleted: true, deletedAt: new Date() } });
        await UserReaction.updateMany({ userId: user._id }, { $set: { isDeleted: true, deletedAt: new Date() } });
        return user;
    }
}
