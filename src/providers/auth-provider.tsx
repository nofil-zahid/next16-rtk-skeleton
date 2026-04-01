'use client';
import { ReactComponentChildren } from '@/types/component';
import { SessionProvider } from 'next-auth/react';

const AuthProvider = ({ children }: ReactComponentChildren) => {
  return <SessionProvider>{children}</SessionProvider>;
};

export default AuthProvider;
