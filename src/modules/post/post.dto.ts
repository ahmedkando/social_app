import z from 'zod';
import { BadRequestException, SYS_REACTION } from '../../common';
import { Types } from 'mongoose';

export interface CreatePostDTO{
    content?:string;
    attachements?:string[];
}

export const createPostSchema = z
.object({
    content : z.string().optional(),
    attachements : z.array(z.string()).optional(),

})
.refine((data) => {
    const {content ,attachements} = data;
    if(!content && (!attachements || attachements.length === 0)){
        throw new BadRequestException("Content or attachments must be provided ")
    }
    return true;
});

