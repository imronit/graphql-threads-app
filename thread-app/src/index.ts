import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

const app = express();
const PORT = process.env.PORT || 8000;
//create graphql server
const server = new ApolloServer({
  typeDefs: `#graphql
    type Query {
      hello: String
      say(name: String) : String
    }
  `,
  resolvers: {
    Query: {
      hello: () => "Apollo Server is running successfully!",
      say: (_, { name }: { name: string }) => `Hey ${name}, how are you?`,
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
