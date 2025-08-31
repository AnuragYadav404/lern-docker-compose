"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const prismaClient_1 = require("./prismaClient");
const app = (0, express_1.default)();
function randomNameGenerator() {
    let name = "";
    for (let index = 0; index < 10; index++) {
        name += Math.random() * 10;
    }
    return name;
}
app.get("/", async (req, res) => {
    const users = await prismaClient_1.prisma.user.findMany();
    return res.status(200).json({
        message: "Server is up and running",
        users
    });
});
app.post("/create_user", async (req, res) => {
    try {
        const created_user = await prismaClient_1.prisma.user.create({
            data: {
                name: randomNameGenerator()
            }
        });
        return res.status(200).json({
            message: "User created",
            created_user
        });
    }
    catch (exc) {
        return res.status(300).json({
            message: "User creation failed"
        });
    }
});
app.listen(3000, () => {
    console.log("Backend running on http://localhost:3000");
});
