'use client';
import { useProfileQuery } from '@/lib/redux/query/auth';
import { AppDispatch, RootState } from '@/lib/redux/store';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '@/lib/redux/slices/counter';
import { showToast } from '@/lib/toaster';

export default function SignInPage() {
  // const [login, { isError, isLoading, isSuccess }] = useLoginMutation();
  const { isLoading: isProfileLoading, data, isError, error, isSuccess } = useProfileQuery();

  const count = useSelector((state: RootState) => state.counterw.value);
  const dispatch = useDispatch<AppDispatch>();

  const { status } = useSession();

  const handleSignIn = async () => {
    const res = await signIn('credentials', {
      username: 'nofil-iowqeoiwuqoeuqwoueio',
      email: 'nofil@yopmail.com',
      password: 'password1234567890',
      redirect: false,
    });
    if (!res?.ok) {
      showToast({ type: 'error', text: res?.error || 'Something went wrong' });
    }
    console.log('res-cleint-side-component---->:', res);
  };

  useEffect(() => {
    console.log('data:', data);
  }, [data]);

  // console.log(isError, isLoading, isSuccess);

  return (
    <div>
      <div>
        <div>count: {count}</div>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
      </div>
      <div>isProfileLoading: {isProfileLoading.toString()}</div>
      <h1 className="text-3xl">Sign In</h1>
      <button onClick={handleSignIn}>Sign-in</button>
      <div className="flex flex-col pt-5">
        status: {status} <br /> <br /> <br /> <br />
        {status === 'authenticated' && (
          <div>
            <p>Authenticated</p>
            <button onClick={() => signOut()}>Sign-out</button>
          </div>
        )}
        E: {isError ? JSON.stringify(error) : 'no Error'} <br />
        S: {isSuccess ? 'Success' : 'no success'} <br />
        L: {isProfileLoading ? 'loading...' : 'no loading'} <br />
      </div>
    </div>
  );
}
