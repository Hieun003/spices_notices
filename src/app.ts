import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { ApolloServer, gql } from "apollo-server-express";
import { menuSchema } from "./schema/menuSchema";
import { MenuController } from "./controllers/menuController";
import { io as ClientSocket } from "socket.io-client";
import http from "http";
import { Server } from "socket.io";

async function startServer() {
    const app = express();

    const httpServer = http.createServer(app);

    const mainServerSocket = ClientSocket("https://spices-notice.bpg.vn", {
        transports: ["websocket"],
    });

    const io = new Server(httpServer, {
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
                    MenuController.Mutation.updateMenu(undefined, {
                        input: {
                            id: data['id'],
                            Menu: data['newMenuData']
                        }
                    });
                }
            });
        });
    });

    const server = new ApolloServer({
        typeDefs: [
            gql`type Query { _: Boolean } type Mutation { _: Boolean }`,
            menuSchema
        ],
        resolvers: [MenuController]
    });

    await server.start();
    server.applyMiddleware({ app, path: "/graphql" });

    httpServer.listen(process.env.PORT, () => {
        console.log("🚀 GraphQL + Socket server is running");
    });
}

startServer();
