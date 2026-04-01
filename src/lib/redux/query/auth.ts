import { generateApiInstance } from '@/helpers/redux/api';

const authApi = generateApiInstance({ reducerPath: 'authApi' }).injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (credentials: { username: string }) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // Logout
    logout: builder.mutation({
      query: () => ({
        url: '/logout',
        method: 'POST',
      }),
    }),

    // profile
    profile: builder.query<unknown, void>({
      query: () => `/auth/profile`,
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation, useProfileQuery } = authApi;

export default authApi;
