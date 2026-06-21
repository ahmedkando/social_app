import { Types } from "mongoose";
import { CreateCommentDTO } from "./comment.dto";
import { CommentRepository } from "../../DB/models/comment/comment.repository";
import { PostRepository } from "../../DB/models/post/post.repository";
import { NotFoundException } from "../../common";
import { IPost } from "../../common";



class CommentService{
    constructor(
        private readonly commentRepository:CommentRepository,
        private readonly postRepository:PostRepository,
    ){}

    async create (createCommentDTO:CreateCommentDTO,params:any,userId:Types.ObjectId){
        const postExisst =  await this.postRepository.getOne({_id:params.postId});
        if(!postExisst) throw new NotFoundException("post not found");

        let parentCommnetExist=undefined;
        if(params.parentId){
             parentCommnetExist =await this.commentRepository.getOne({_id:params.parentId});
            if(!parentCommnetExist) throw new NotFoundException(" comment not found")
        }
    return await this.commentRepository.create({
        ...createCommentDTO,
        ...params,
        userId,
        postId: params.postId|| parentCommnetExist?.postId,
    });
    

    }

    async getAll(params:any){
        const commnets = await this.commentRepository.getAll({
            postId: params.postId,
            parentId: params.parentId,
        });
        if(commnets.length == 0) throw new NotFoundException("comments not found");
        return commnets;

    }



    async delete (id:Types.ObjectId,userId:Types.ObjectId){
        const commnetExist = await this.commentRepository.getOne(
            {_id:id},
            {},
            {populate: [{path:"postId"}]},
        );
        if(!commnetExist) throw new NotFoundException("comment not found");
        
        // {_id,content , attachemnts , userId:1 , parentId:1,postId :[{userId:1}]}
        //
        let commnetAuthor =commnetExist.userId.toString();
        let postAuthor = (commnetExist.postId as IPost[])[0]?.userId.toString();

        if(![postAuthor , commnetAuthor].includes(userId.toString())){
            throw new NotFoundException("you are not authorized to delete this comment");
            
        }
        //delete commnet 
        await this.commentRepository.deleteOne({_id:id});
       
    }

    async getOne(id:Types.ObjectId){
        return await this.commentRepository.getOne({_id:id});
    }

    async update(id:Types.ObjectId, updateData:any,userId:Types.ObjectId){
        const comment = await this.commentRepository.getOne({_id:id});
        if(!comment) throw new NotFoundException("comment not found");
        if(comment.userId.toString() !== userId.toString()) throw new NotFoundException("not authorized");
        return await this.commentRepository.updateOne({_id:id}, updateData as any);
    }

    async hardDelete(id:Types.ObjectId, userId:Types.ObjectId){
        const comment = await this.commentRepository.getOne({_id:id});
        if(!comment) throw new NotFoundException("comment not found");
        if(comment.userId.toString() !== userId.toString()) throw new NotFoundException("not authorized");
        return await this.commentRepository.hardDeleteOne({_id:id} as any);
    }
}

export default new CommentService(new CommentRepository(),new PostRepository());