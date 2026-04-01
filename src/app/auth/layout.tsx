import { ReactComponentChildren } from '@/types/component';
import Link from 'next/link';

export default function AuthLayout({ children }: ReactComponentChildren) {
  return (
    <div className="h-screen">
      <nav className="flex gap-4 mt-10">
        {/* <Link href="/">Home</Link> */}
        <Link href="/auth/sign-in">Sign In</Link>
        <Link href="/auth/sign-up">Sign Up</Link>
        <Link href="/auth/forgot-password">Forgot Password</Link>
        <Link href="/auth/reset-password">Reset Password</Link>
      </nav>
      <br />
      <br />
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
