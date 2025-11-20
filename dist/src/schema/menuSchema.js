"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuSchema = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.menuSchema = (0, apollo_server_express_1.gql) `
    type Menu {
        id: Int
        STT: Int
        BookingCode: String
        Date: String
        Menu: [String]
        Note: [String]
    }

    input MenuItemInput {
        qty: Int!
        item: String!
    }

    input MenuUpdateInput {
        id: Int!
        Menu: [MenuItemInput]
    }

    extend type Query {
        menu: [Menu]
    }

    extend type Mutation {
        updateMenu(input: MenuUpdateInput!): Menu
    }
`;
//# sourceMappingURL=menuSchema.js.map