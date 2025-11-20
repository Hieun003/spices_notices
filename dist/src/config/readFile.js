"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeMenus = exports.readMenus = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const runtimePath = path_1.default.resolve(process.env.MENU_RUNTIME_PATH || "./src/config/menuData.json");
const samplePath = path_1.default.resolve(process.env.MENU_SAMPLE_PATH || "./src/config/menuData.sample.json");
if (!fs_1.default.existsSync(runtimePath)) {
    fs_1.default.copyFileSync(samplePath, runtimePath);
}
const readMenus = () => {
    const data = fs_1.default.readFileSync(runtimePath, "utf-8");
    return JSON.parse(data);
};
exports.readMenus = readMenus;
const writeMenus = (menus) => {
    fs_1.default.writeFileSync(runtimePath, JSON.stringify(menus, null, 2), "utf-8");
};
exports.writeMenus = writeMenus;
//# sourceMappingURL=readFile.js.map