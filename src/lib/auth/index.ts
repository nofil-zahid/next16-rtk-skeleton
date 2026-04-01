import CredentialsProvider from 'next-auth/providers/credentials';
import { NextAuthOptions } from 'next-auth';
import { envVars } from '@/config/env';
import { routes } from '@/constants/routes';
import authApi from '../redux/query/auth';
import { rtk } from '../redux/store';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        console.log('credentials:->', credentials);
        const res = await rtk.serverSideRequest(authApi, 'login', {
          username: 'nofil',
        });
        if (res.error) {
          throw new Error(res.error.data.message);
        }
        return res.data.user;
      },
    }),
  ],

  session: {
    strategy: 'jwt',
    maxAge: 30 * (24 * 60 * 60),
  },

  secret: envVars.NEXTAUTH_SECRET,

  cookies: {
    sessionToken: {
      name: `${envVars.isProd ? '__Secure-' : ''}next-auth.session-token`,
      options: {
        domain: envVars.isProd
          ? `.${envVars.NEXT_PUBLIC_MAIN_DOMAIN}`
          : envVars.NEXT_PUBLIC_MAIN_DOMAIN,
        path: '/',
        httpOnly: envVars.isProd,
        sameSite: 'lax',
        secure: envVars.isProd,
      },
    },
  },

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token = { ...token, user };
      }
      if (trigger === 'update' && session?.user) {
        token.user = { ...session.user };
      }
      return token;
    },

    async session({ session, token }) {
      const { user } = token;
      session.user = {
        ...(session.user || {}),
        ...(user ?? {}),
      };
      return session;
    },
  },

  pages: {
    signIn: routes.ui.auth.signIn,
  },
};
