import { type VerifyAuthRoute } from '@/schema/dynamic-route';

export const routes = Object.freeze({
  root: '/',
  ui: {
    auth: {
      signIn: '/auth/sign-in',
      signUp: '/auth/sign-up',
      resetPassword: '/auth/reset-password',
      forgotPassword: '/auth/forgot-password',
      verify: (entity: VerifyAuthRoute) => `/auth/verify/${entity}`,
    },
  },
  api: {
    health: '/api/health',
    ip: '/api/ip',
    auth: {
      login: '/api/auth/login',
      logout: '/api/auth/logout',
      register: '/api/auth/register',
      forgotPassword: '/api/auth/forgot-password',
      resetPassword: '/api/auth/reset-password',
      verify: '/api/auth/verify',
    },
  },
});
