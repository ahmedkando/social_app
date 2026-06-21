import { SYS_ROLE, SYS_GENDER, SYS_PROVIDER } from "../../../common";
export interface IUser {
    userName: string;
    email: string;
    phoneNumber?: string;
    password: string;
    role: SYS_ROLE;
    gender: SYS_GENDER;
    provider: SYS_PROVIDER;
    profilePic: string;
}
//# sourceMappingURL=user.interface.d.ts.map