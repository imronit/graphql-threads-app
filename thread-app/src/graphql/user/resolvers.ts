import { prismaClient } from "../../lib/db.js";

const queries = {
  hello: () => "Apollo Server is running successfully!",
  say: (_: any, { name }: { name: string }) => `Hey ${name}, how are you?`,
};

const mutations = {
  createUser: async (
    _: any,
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
    return "id";
  },
};

export const resolvers = { queries, mutations };
