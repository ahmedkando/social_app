"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const router = (0, express_1.Router)();
//signup
router.post('/signup', (req, res) => {
    //service logic for signup
    auth_service_1.default.signup(req.body);
    //send response
});
exports.default = router;
//# sourceMappingURL=auth.controller.js.map