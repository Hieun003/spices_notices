import fs from "fs";
import path from "path";
import { Menu } from "../model/menu";
import dotenv from "dotenv";
dotenv.config();

const runtimePath = path.resolve(process.env.MENU_RUNTIME_PATH || "./src/config/menuData.json");
const samplePath = path.resolve(process.env.MENU_SAMPLE_PATH || "./src/config/menuData.sample.json");

if (!fs.existsSync(runtimePath)) {
  fs.copyFileSync(samplePath, runtimePath);
}

export const readMenus = (): Menu[] => {
  const data = fs.readFileSync(runtimePath, "utf-8");
  return JSON.parse(data);
};

export const writeMenus = (menus: Menu[]) => {
  fs.writeFileSync(runtimePath, JSON.stringify(menus, null, 2), "utf-8");
};
