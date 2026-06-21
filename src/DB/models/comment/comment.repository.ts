import {IComment} from "../../../common";
import {AbstractRepository} from "../../abstract.repository";
import {Comment} from "./comment.model";
import { UserReaction } from "../user-reaction/user-reaction.model";
import { ON_MODEL } from "../../../common/enum";
import { Post } from "../post/post.model";

export class CommentRepository extends AbstractRepository<IComment>{
    constructor() {
        super(Comment);
    }

    // override soft delete to cascade to replies and delete reactions
    public async deleteOne(filter:any){
        const comment = await this.getOne(filter as any);
        if(!comment) return null;
        // soft-delete this comment
        await super.deleteOne({ _id: comment._id } as any);
        // cascade replies
        await this.model.updateMany({ parentId: comment._id }, { $set: { isDeleted: true, deletedAt: new Date() } });
        // remove reactions for this comment
        await UserReaction.updateMany({ refId: comment._id, onModel: ON_MODEL.Comment }, { $set: { isDeleted: true, deletedAt: new Date() } } as any);
        // decrement post comment count
        if(comment.postId){
            await Post.updateOne({ _id: comment.postId }, { $inc: { commentsCount: -1 } });
        }
        return comment;
    }
}
export const commnetRepo= new CommentRepository();
