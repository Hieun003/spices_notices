
import { readMenus, writeMenus } from "../config/readFile";

export const MenuController = {
   Query: {
        menu: (parent: any) => readMenus(),
   },
   Mutation: {
        updateMenu: (parent: any, { input } : any) => {
          const menus = readMenus();
          const choosingMenuIndex = menus.findIndex(i => i.id == input.id);
          if(choosingMenuIndex == -1) throw new Error("Menu not found");

          let convertedMenu = undefined;
          convertedMenu = input.Menu.map((m: { qty: any; item: any; }) => `${m.qty} x ${m.item}`);


          menus[choosingMenuIndex] = {...menus[choosingMenuIndex], ...(convertedMenu && {Menu: convertedMenu})}

          writeMenus(menus);

          return menus[choosingMenuIndex]
    } 
   }
}