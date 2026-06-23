import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { Resolver } from "node:dns";
import { prismaClient } from "./lib/db.js";
const app = express();
const PORT = process.env.PORT || 8000;
//create graphql server
const server = new ApolloServer({
  typeDefs: `#graphql
    type Query {
      hello: String
      say(name: String) : String
    }
    type Mutation {
    createUser(firstName: String!, lastName: String!, email:String!,password: String!) : Boolean!
    }
  `,
  resolvers: {
    Query: {
      hello: () => "Apollo Server is running successfully!",
      say: (_, { name }: { name: string }) => `Hey ${name}, how are you?`,
    },
    Mutation: {
      createUser: async (
        _,
        {
          firstName,
          lastName,
          email,
          password,
        }: {
          firstName: string;
          lastName: string;
          email: string;
          password: string;
        },
      ) => {
        await prismaClient.user.create({
          data: {
            email,
            firstName,
            lastName,
            password,
            salt: "random_salt",
          },
        });
        return true;
      },
    },
  },
});
await server.start();
app.get("/", (req, res) => {
  res.json({ message: "Server is up" });
});
app.use(express.json());
app.use("/graphql", expressMiddleware(server));
app.listen(PORT, () => {
  console.log(`Server starting on ${PORT}`);
});
