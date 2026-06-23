import { ApolloServer } from "@apollo/server";
import { prismaClient } from "../lib/db.js";
import { User } from "./user/index.js";
async function createApolloServer() {
  const server = new ApolloServer({
    typeDefs: `#graphql
    type Query {${User.queries}
      
    }
    type Mutation {${User.mutations}
    }
  `,
    resolvers: {
      Query: {
        ...User.resolvers.queries,
      },
      Mutation: {
        ...User.resolvers.mutations,
      },
    },
  });
  await server.start();
  return server;
}
export default createApolloServer;
