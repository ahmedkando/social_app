import { Types } from "mongoose";
import { UserRepositry } from "../../DB/models/user/user.repository";

export class UserService {
    constructor(private readonly userRepo: UserRepositry) {}

    async create(payload:any){
        return await this.userRepo.create(payload);
    }

    async getAll(filter:any){
        return await this.userRepo.getAll(filter || {});
    }

    async getOne(id:Types.ObjectId){
        return await this.userRepo.getOne({_id:id} as any);
    }

    async update(id:Types.ObjectId, updateData:any){
        return await this.userRepo.updateOne({_id:id} as any, updateData as any);
    }

    async delete(id:Types.ObjectId){
        return await this.userRepo.deleteOne({_id:id} as any);
    }

    async hardDelete(id:Types.ObjectId){
        return await this.userRepo.hardDeleteOne({_id:id} as any);
    }
}

export default new UserService(new UserRepositry());
