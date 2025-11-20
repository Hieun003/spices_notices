"use strict";
// import mongoose from "mongoose";
// import bcrypt from "bcrypt";
// import { User } from "./models/User";
// import { Post } from "./models/Post";
// import { DbConnect as connectDB } from './config/db';
Object.defineProperty(exports, "__esModule", { value: true });
// async function seedData() {
//     await connectDB();
//     await User.deleteMany();
//     await Post.deleteMany();
//     // Tạo user mẫu
//   const hashedPassword = await bcrypt.hash("123456", 10);
//   const users = await User.insertMany([
//     { name: "Hieu", userName: "hieu", password: hashedPassword, role: "ADMIN" },
//     { name: "Mai", userName: "mai", password: hashedPassword, role: "USER" },
//     { name: "Tuan", userName: "tuan", password: hashedPassword, role: "USER" }
//   ]);
//   // Tạo post mẫu, mỗi bài gắn với 1 user
//   const posts = await Post.insertMany([
//     { title: "GraphQL cơ bản", content: "Giới thiệu về GraphQL", authorId: users[0]!._id },
//     { title: "Phân trang trong GraphQL", content: "Hướng dẫn skip/limit", authorId: users[0]!._id },
//     { title: "Authentication với JWT", content: "Bảo mật API GraphQL", authorId: users[1]!._id },
//     { title: "Sử dụng DataLoader", content: "Giải quyết N+1 query", authorId: users[2]!._id }
//   ]);
//   console.log("✅ Seed dữ liệu thành công!");
//   process.exit(0);
// }
// seedData().catch(err => {
//   console.error(err);
//   process.exit(1);
// });
//# sourceMappingURL=seed.js.map