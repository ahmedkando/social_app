import { Types } from "mongoose";
import { ON_MODEL, SYS_REACTION } from "../enum";


export interface IUserReaction{
    userId: Types.ObjectId;
    refId:Types.ObjectId;// postId or commentId
    onModel:ON_MODEL;
    reaction: SYS_REACTION;
    isDeleted?: boolean;
    deletedAt?: Date;

}