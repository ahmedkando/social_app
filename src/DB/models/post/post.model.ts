import {model,Schema} from "mongoose";
import { IPost } from "../../../common";

const schema = new Schema<IPost>({

    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    content:String,
    attachments:[String],
    reactionCount:{type:Number,default:0},
    commentsCount:{type:Number,default:0},
    shareCount:{type:Number,default:0},
    isDeleted:{type:Boolean,default:false},
    deletedAt:Date,
},
{
    timestamps:true,
},

);
export const Post = model<IPost>("Post",schema);
