import { signIn, signOut } from 'next-auth/react';
import { routes } from '@/constants/routes';
import { CurrentUser } from '@/types/user';

export const hardLogout = async () => {
  localStorage.clear();
  sessionStorage.clear();
  await signOut({ redirect: false });
  window.location.replace(routes.ui.auth.signIn);
};

export const isTokenValid = (token: string) => {
  if (!token || typeof token !== 'string') {
    return false;
  }

  try {
    const payloadBase64 = token.split('.')[1];
    if (!payloadBase64) return false;

    const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
    const payload = JSON.parse(payloadJson);

    const { iat, exp } = payload;
    if (typeof iat !== 'number' || typeof exp !== 'number') {
      return false;
    }

    const now = Math.floor(Date.now() / 1000);

    return exp > iat && now >= iat && now < exp;
  } catch {
    return false;
  }
};

export const refreshTokenHandler = async (currentUser: CurrentUser) => {
  localStorage.clear();
  sessionStorage.clear();
  const currentPath = window.location.pathname + window.location.search;
  const isProfilePage = currentPath.startsWith(routes.ui.auth.signIn);

  if (isProfilePage) {
    const result = await signIn('credentials', {
      email: currentUser?.email,
      id: currentUser?.id,
      password: 'password',
      browserUrl: window.location.href,
      type: 'refresh-token',
      token: currentUser?.accessToken,
      redirect: false,
      callbackUrl: currentPath,
    });

    if (result?.ok) {
      const currentPathNow = window.location.pathname + window.location.search;
      if (currentPathNow !== currentPath) {
        window.history.replaceState({}, '', currentPath);
      }
    }
  } else {
    await signIn('credentials', {
      email: currentUser?.email,
      id: currentUser?.id,
      password: 'password',
      browserUrl: window.location.href,
      type: 'refresh-token',
      token: currentUser?.accessToken,
    });
  }
};
