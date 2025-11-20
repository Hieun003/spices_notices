"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const apollo_server_express_1 = require("apollo-server-express");
const menuSchema_1 = require("./schema/menuSchema");
const menuController_1 = require("./controllers/menuController");
const socket_io_client_1 = require("socket.io-client");
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
async function startServer() {
    const app = (0, express_1.default)();
    const httpServer = http_1.default.createServer(app);
    const mainServerSocket = (0, socket_io_client_1.io)("https://spices-notice.bpg.vn", {
        transports: ["websocket"],
    });
    const io = new socket_io_1.Server(httpServer, {
        cors: { origin: "*" },
    });
    io.on("connection", (socket) => {
        console.log("✅ Client connected:", socket.id);
        socket.on("disconnect", (reason) => {
            console.log("⚠️ Client disconnected:", socket.id, reason);
            mainServerSocket.on("connect", () => {
                console.log("🔌 Mid-server connected to MAIN server:", mainServerSocket.id);
            });
            mainServerSocket.on("order:update", async (data) => {
                console.log("📥 Received order update from MAIN server:", data);
                io.emit("order:update", data);
                if (data != null) {
                    menuController_1.MenuController.Mutation.updateMenu(undefined, {
                        input: {
                            id: data['id'],
                            Menu: data['newMenuData']
                        }
                    });
                }
            });
        });
    });
    const server = new apollo_server_express_1.ApolloServer({
        typeDefs: [
            (0, apollo_server_express_1.gql) `type Query { _: Boolean } type Mutation { _: Boolean }`,
            menuSchema_1.menuSchema
        ],
        resolvers: [menuController_1.MenuController]
    });
    await server.start();
    server.applyMiddleware({ app, path: "/graphql" });
    httpServer.listen(process.env.PORT, () => {
        console.log("🚀 GraphQL + Socket server is running");
    });
}
startServer();
//# sourceMappingURL=app.js.map