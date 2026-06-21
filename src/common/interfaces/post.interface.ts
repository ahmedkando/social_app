import {Types} from 'mongoose';

export interface IPost{
    userId: Types.ObjectId;
    content?: string;
    attachments?:string[];//[url,url,...]
    reactionCount:number;// calculated field >> user reaction length
    commentsCount: number; // calculated field >> comment length
    shareCount: number;// calculated field >> share length
    isDeleted?: boolean;
    deletedAt?: Date;
}