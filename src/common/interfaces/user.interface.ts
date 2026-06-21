
import {SYS_ROLE, SYS_GENDER ,SYS_PROVIDER} from "../enum" ;
export interface IUser{
    userName:string;
    email:string;
    phoneNumber?:string;
    password:string;
    role:SYS_ROLE;
    gender?:SYS_GENDER|undefined;
    provider:SYS_PROVIDER;// 0>> system,1>>gogole
    profilePic?:string;
    isDeleted?: boolean;
    deletedAt?: Date;
}