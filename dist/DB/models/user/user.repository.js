"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepositry = void 0;
const abstract_repository_1 = require("../../abstract.repository");
const user_model_1 = require("./user.model");
class UserRepositry extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(user_model_1.User);
    }
}
exports.UserRepositry = UserRepositry;
//# sourceMappingURL=user.repository.js.map