"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const common_1 = require("./common");
const connection_1 = require("./DB/connection");
function bootstrap() {
    const app = (0, express_1.default)();
    const port = 3000;
    (0, connection_1.connectToDB)();
    //routing 
    app.use('/auth', modules_1.authRouter);
    app.use((error, req, res, next) => {
        return res.status(error.cause || 500).json({
            message: error.message,
            details: error instanceof common_1.BadRequestException ? error.details : undefined,
            success: false,
        });
    });
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}
//# sourceMappingURL=app.controller.js.map