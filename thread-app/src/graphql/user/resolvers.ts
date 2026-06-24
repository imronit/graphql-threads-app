import { prismaClient } from "../../lib/db.js";
import type { createUserPayload } from "../../services/user.js";
import UserService from "../../services/user.js";

const queries = {
  hello: () => "Apollo Server is running successfully!",
  say: (_: any, { name }: { name: string }) => `Hey ${name}, how are you?`,
  getUserToken: async (
    _: any,
    payload: { email: string; password: string },
  ) => {
    const token = await UserService.getUserToken({
      email: payload.email,
      password: payload.password,
    });
    return token;
  },
};

const mutations = {
  createUser: async (_: any, payload: createUserPayload) => {
    const res = await UserService.createUser(payload);
    return res.id;
  },
};

export const resolvers = { queries, mutations };
