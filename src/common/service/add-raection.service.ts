 import {  BadRequestException, NotFoundException } from "../util";
 import { Types } from "mongoose";
 import { AddReactionDTO } from "../dto";
 import { CommentRepository} from "../../DB/models/comment/comment.repository";
 import { UserReactionRepository } from "../../DB/models/user-reaction/user-reaction.repository";
import { PostRepository } from "../../DB/models/post/post.repository";
import { ON_MODEL } from "../enum";

 
 function toModel(colletionNmae: string){
    switch(colletionNmae){
        case "posts":
            return ON_MODEL.Post;
        case "comments":
            return ON_MODEL.Comment;
        default:
            throw new BadRequestException("Invalid collection name");
    }
 }
 
 export const addReaction   = async (
    addReactionDTO: AddReactionDTO,
    userId: Types.ObjectId,
    repo :PostRepository | CommentRepository,
) => {
        //check post existence
        const docExistence = await repo.getOne({ _id: addReactionDTO.postId });

        if (!docExistence) {
            throw new NotFoundException(`${repo.model.modelName}not found`);
        }
        // check user reaction existence
    
        const collectionName = docExistence.collection.name;


        
        const userReactionRepository = new UserReactionRepository();

        const userReaction = await userReactionRepository.getOne({
             _id: addReactionDTO.postId,
              onModel: toModel(collectionName),
              userId,
            });


        //if none >> create new 
        if (!userReaction) {
            await userReactionRepository.create({
                onModel: toModel(collectionName),
                refId: addReactionDTO.postId,
                userId,
                reaction: addReactionDTO.reaction,
            });
            await repo.updateOne(
                { _id: addReactionDTO.postId },
                { $inc: { reactionCount: 1 } } ,
            );
            return;

        }

        // if same >> remove reaction
        if (userReaction.reaction === addReactionDTO.reaction) {
            await userReactionRepository.deleteOne({ _id: userReaction._id });
            await repo.updateOne(
                { _id: addReactionDTO.postId },
                { $inc: { reactionCount: -1 } } ,
            );
            return;
        }
        // if different >> update reaction
        await userReactionRepository.updateOne(
            { _id: userReaction._id },
            { reaction: addReactionDTO.reaction }
        );
        return;


    }