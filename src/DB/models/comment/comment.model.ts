import {model,Schema} from 'mongoose';
import { IComment } from "../../../common";



const schema = new Schema<IComment>({

    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    postId:{type:Schema.Types.ObjectId,ref:"Post",required:true},
    parentId:{type:Schema.Types.ObjectId,ref:"Comment"},
    content:String,
    attachments:String,
    mentions:[{type:Schema.Types.ObjectId,ref:"User"}],
    isDeleted:{type:Boolean,default:false},
    deletedAt:Date,

},{
    timestamps:true,
});


export const Comment = model<IComment>("Comment",schema);

