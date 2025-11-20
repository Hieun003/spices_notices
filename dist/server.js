"use strict";
// import express, { Request, Response } from "express";
// import http from "http";
// import { Server } from "socket.io";
Object.defineProperty(exports, "__esModule", { value: true });
// const app = express();
// app.use(express.json());
// // Tạo HTTP server để gắn Socket.IO vào
// const server = http.createServer(app);
// // Khởi tạo socket server
// const io = new Server(server, {
//   cors: {
//     origin: "*", // Cho FE truy cập, có thể chỉnh theo domain bạn
//   },
// });
// // Lắng nghe client kết nối socket
// io.on("connection", (socket) => {
//   console.log("🔌 Client connected:", socket.id);
//   socket.on("disconnect", () => {
//     console.log("❌ Client disconnected:", socket.id);
//   });
// });
// // =========================
// //  INTERFACE
// // =========================
// interface MenuItem {
//   qty: number;
//   item: string;
// }
// interface OrderUpdate {
//   order_id: number;
//   new_menu: MenuItem[];
// }
// // =========================
// //  API UPDATE ORDER
// // =========================
// app.post("/orders/update", (req: Request, res: Response) => {
//   const data = req.body as OrderUpdate;
//   // Validate
//   if (
//     typeof data.order_id !== "number" ||
//     !Array.isArray(data.new_menu) ||
//     data.new_menu.some(
//       (mi) => typeof mi.qty !== "number" || typeof mi.item !== "string"
//     )
//   ) {
//     return res.status(400).json({ message: "Invalid payload" });
//   }
//   console.log("📦 Received update order:", data);
//   // 🔥 Emit realtime đến tất cả client
//   io.emit("order_updated", data);
//   return res.status(200).json({
//     message: "Order updated successfully",
//     data: data,
//   });
// });
// // =========================
// //  START SERVER
// // =========================
// const port = process.env.PORT || 3000;
// server.listen(port, () => {
//   console.log(`🚀 Server + Socket is running on port ${port}`);
// });
//# sourceMappingURL=server.js.map