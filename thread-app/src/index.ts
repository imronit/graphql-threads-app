import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import createApolloServer from "./graphql/index.js";

const app = express();
const PORT = process.env.PORT || 8000;
//create graphql server

app.get("/", (req, res) => {
  res.json({ message: "Server is up" });
});
app.use(express.json());

const gqlServer = await createApolloServer();
app.use("/graphql", expressMiddleware(gqlServer));
app.listen(PORT, () => {
  console.log(`Server starting on ${PORT}`);
});
