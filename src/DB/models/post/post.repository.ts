import {IPost} from "../../../common";
import {AbstractRepository} from "../../abstract.repository";
import {Post} from "./post.model";
import { Comment } from "../comment/comment.model";
import { UserReaction } from "../user-reaction/user-reaction.model";
import { ON_MODEL } from "../../../common/enum";

export class PostRepository extends AbstractRepository<IPost>{
    constructor() {
        super(Post);
    }

    public async deleteOne(filter:any){
        const post = await this.getOne(filter as any);
        if(!post) return null;
        await super.deleteOne({ _id: post._id } as any);
        // cascade comments
        await Comment.updateMany({ postId: post._id }, { $set: { isDeleted: true, deletedAt: new Date() } });
        // cascade reactions
        await UserReaction.updateMany({ refId: post._id, onModel: ON_MODEL.Post }, { $set: { isDeleted: true, deletedAt: new Date() } } as any);
        return post;
    }
}
