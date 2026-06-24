import { prismaClient } from "../lib/db.js";
import { createHmac, randomBytes } from "node:crypto";
import JWT from "jsonwebtoken";

const JWT_SECRET = "iambatman";
export interface createUserPayload {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
}
export interface getUserTokenPayload {
  email: string;
  password: string;
}
class UserService {
  private static generateHash(salt: string, password: string) {
    const hashedPassword = createHmac("sha256", salt)
      .update(password)
      .digest("hex");
    return hashedPassword;
  }
  public static createUser(payload: createUserPayload) {
    const { firstName, lastName, email, password } = payload;
    const salt = randomBytes(32).toString("hex");
    const hashedPassword = createHmac("sha256", salt)
      .update(password)
      .digest("hex");
    return prismaClient.user.create({
      data: {
        firstName,
        lastName: lastName ?? null,
        email,
        salt,
        password: hashedPassword,
      },
    });
  }
  private static getUserByEmail(email: string) {
    return prismaClient.user.findUnique({ where: { email } });
  }
  public static async getUserToken(payload: getUserTokenPayload) {
    const { email, password } = payload;
    const user = await this.getUserByEmail(email);
    if (!user) throw new Error("user not found");

    const userSalt = user.salt;
    const userHassedPass = this.generateHash(userSalt, password);
    if (userHassedPass !== user.password) throw new Error("Incorrect password");

    const token = JWT.sign({ id: user.id, email: user.email }, JWT_SECRET);
    return token;
  }
}

export default UserService;
