"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuController = void 0;
const readFile_1 = require("../config/readFile");
exports.MenuController = {
    Query: {
        menu: (parent) => (0, readFile_1.readMenus)(),
    },
    Mutation: {
        updateMenu: (parent, { input }) => {
            const menus = (0, readFile_1.readMenus)();
            const choosingMenuIndex = menus.findIndex(i => i.id == input.id);
            if (choosingMenuIndex == -1)
                throw new Error("Menu not found");
            let convertedMenu = undefined;
            convertedMenu = input.Menu.map((m) => `${m.qty} x ${m.item}`);
            menus[choosingMenuIndex] = { ...menus[choosingMenuIndex], ...(convertedMenu && { Menu: convertedMenu }) };
            (0, readFile_1.writeMenus)(menus);
            return menus[choosingMenuIndex];
        }
    }
};
//# sourceMappingURL=menuController.js.map