import { model, Schema } from "mongoose";
import { IUserReaction, SYS_REACTION } from "../../../common";
import { ON_MODEL } from "../../../common";

const schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        refId: { type: Schema.Types.ObjectId, refPath: "onModel", required: true }, // postId or commentId
        onModel: {
            type: String,
            enum: ON_MODEL,
            required: true,
        },
        reaction: {
            type: Number,
            enum: SYS_REACTION,
            deafault: SYS_REACTION.like,
        },
    },
    {
        timestamps: true,

    },
);

// add soft-delete fields
schema.add({ isDeleted: { type: Boolean, default: false }, deletedAt: Date });


export const UserReaction = model<IUserReaction>("UserReaction", schema);