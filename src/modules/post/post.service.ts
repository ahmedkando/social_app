import { Types } from "mongoose";
import { PostRepository } from "../../DB/models/post/post.repository";
import { CreatePostDTO} from "./post.dto";
import { UserReactionRepository } from "../../DB/models/user-reaction/user-reaction.repository";
import { AddReactionDTO } from "../../common/dto";
import { addReaction } from "../../common/service/add-raection.service";




export class PostService {
    constructor(
        private readonly postRepository: PostRepository,
        private readonly userReactionRepository: UserReactionRepository
    ) { }
    async create(createPostDTO: CreatePostDTO, userId: Types.ObjectId) {
        return await this.postRepository.create({ ...createPostDTO, userId });

    }
    async getOne(id: Types.ObjectId){
        return await this.postRepository.getOne({_id:id});
    }

    async getAll(filter:any){
        return await this.postRepository.getAll(filter || {});
    }

    async update(id: Types.ObjectId, updateData:any){
        return await this.postRepository.updateOne({_id:id}, updateData as any);
    }

    async delete(id: Types.ObjectId){
        return await this.postRepository.deleteOne({_id:id} as any);
    }

    async hardDelete(id: Types.ObjectId){
        return await this.postRepository.hardDeleteOne({_id:id} as any);
    }
    async addReaction(addReactionDTO: AddReactionDTO, userId: Types.ObjectId) {
        return await addReaction(addReactionDTO, userId, this.postRepository);
    }

}

export default new PostService(new PostRepository(),new UserReactionRepository());