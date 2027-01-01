import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { upsertGoogleUser } from '@/lib/users';

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID ?? process.env.GOOGLE_CLIENT_ID,
      clientSecret:
        process.env.AUTH_GOOGLE_SECRET ?? process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account?.provider === 'google' && profile?.email) {
        const googleSub = account.providerAccountId;
        const user = await upsertGoogleUser({
          googleSub,
          email: profile.email,
          name: profile.name ?? profile.email,
        });
        token.userId = user.id;
        token.googleSub = googleSub;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && typeof token.userId === 'string') {
        session.user.id = token.userId;
      }
      return session;
    },
  },
});
