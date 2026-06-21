"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticated = void 0;
const isAuthenticated = (req, res, next) => {
    //get authorization from req
    // check token
    //check user into DB
    let user = { userName: "", email: "" }; //await user.Repo.getone{} // {}|null
    //inject user into req
    req.user = user;
    next();
};
exports.isAuthenticated = isAuthenticated;
//# sourceMappingURL=authentication.middleware.js.map