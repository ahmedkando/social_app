import {Types} from 'mongoose';
import {SYS_REACTION} from "../enum";

export interface AddReactionDTO{
    postId :Types.ObjectId;
    reaction:SYS_REACTION;
    
}