import { gql } from "apollo-server-express";

export const menuSchema = gql`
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