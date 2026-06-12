import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "tradeglobal_secret";

export const resolvers = {
  Query: {
    me: (_: unknown, __: unknown, context: { userId?: string }) => {
      return context.userId ? { id: context.userId } : null;
    },
  },
  Mutation: {
    register: async (_: unknown, { name, email, password, role }: { name: string; email: string; password: string; role: string }) => {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new Error("Email already registered.");
      const allowedRoles = ["buyer", "seller"];
      if (!allowedRoles.includes(role)) {
        throw new Error("Invalid role. Please select buyer or seller.");
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({ data: { name, email, passwordHash, role } });
      const token = jwt.sign({ userId: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
      return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
    },

    login: async (_: unknown, { email, password }: { email: string; password: string }) => {
      const isAdminLogin = email === "dhinesh@gmail.com";
      if (isAdminLogin && password !== "123456") {
        throw new Error("Invalid email or password.");
      }

      let user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        if (isAdminLogin) {
          const passwordHash = await bcrypt.hash(password, 10);
          user = await prisma.user.create({ data: { name: "Admin", email, passwordHash, role: "admin" } });
        } else {
          throw new Error("Invalid email or password.");
        }
      }

      if (isAdminLogin) {
        if (user.role !== "admin") {
          throw new Error("Access denied. This portal is for admins only.");
        }
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
          throw new Error("Invalid email or password.");
        }
      } else {
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) throw new Error("Invalid email or password.");
      }

      const token = jwt.sign({ userId: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
      return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
    },
  },
};
