import {Types} from 'mongoose';
import { IPost } from "../../common";


export interface IComment{
    userId: Types.ObjectId;
    postId:Types.ObjectId| IPost[];
    parentId?:Types.ObjectId;
    content?: string;
    attachments?:string;//[url,url,...]
    mentions?:Types.ObjectId[];
    isDeleted?: boolean;
    deletedAt?: Date;

}
