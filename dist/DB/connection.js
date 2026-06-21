"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToDB = connectToDB;
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("../config");
function connectToDB() {
    mongoose_1.default.connect(config_1.DB_URL)
        .then(() => console.log("connected to DB"))
        .catch((err) => console.log("failed to connect to DB", err.message));
}
//# sourceMappingURL=connection.js.map