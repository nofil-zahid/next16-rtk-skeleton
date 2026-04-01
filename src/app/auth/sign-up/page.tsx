'use client';
import { useSession } from 'next-auth/react';

export default function SignUpPage() {
  const { data, status } = useSession();
  return (
    <div>
      <h1>Sign Up</h1>
      <p>Status: {status}</p>
      <p>Data: {JSON.stringify(data)}</p>
    </div>
  );
}
