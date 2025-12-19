import db from "@/lib/db";
import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }
        const user = await db.user.findUnique({
          where: {
            email: credentials.email,
          },
        });
        console.log({user})
        if (!user || user?.deletedAt !== null) {
          return null;
        }
        const validPassword = await compare(
          credentials.password,
          user.password
        );
        if (!validPassword) {
          return null;
        }
        const { id, userName, email, isAdmin } = user;
        return { id, name: userName, email, isAdmin };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "auth/login" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token.id = user.id),
          (token.name = user.name),
          (token.email = user.email),
          (token.isAdmin = user.isAdmin);
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user = {
          id: token.id,
          name: token.name,
          email: token.email,
          isAdmin: token.isAdmin,
        };
      }
      return session;
    },
  },
  secret: process.env.AUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
