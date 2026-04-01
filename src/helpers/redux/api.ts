import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { envVars } from '@/config/env';
import { getSession } from 'next-auth/react';
import { routes } from '@/constants/routes';
import { getServerSession } from 'next-auth';

const publicRoutes = [routes.api.auth.login];

export const generateApiInstance = ({
  reducerPath,
}: Pick<ReturnType<typeof createApi>, 'reducerPath'>) => {
  const api = createApi({
    reducerPath,
    baseQuery: fetchBaseQuery({
      baseUrl: envVars.NEXT_PUBLIC_BE_API_URL,
      prepareHeaders: async (headers, { endpoint }) => {
        if (publicRoutes.includes(endpoint as string)) {
          headers.set('Content-Type', 'application/json');
          return headers;
        }
        let token: string | undefined;
        if (typeof window === 'undefined') {
          const session = await getServerSession();
          token = session?.user.accessToken;
        } else {
          const session = await getSession();
          token = session?.user?.accessToken;
        }
        if (token) {
          headers.set('Authorization', `Bearer ${token}`);
        }
        headers.set('Content-Type', 'application/json');
        return headers;
      },
    }),
    endpoints: () => ({}),
  });
  return api;
};
