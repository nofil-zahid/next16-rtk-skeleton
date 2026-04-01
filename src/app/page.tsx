'use client';

import { useModalToggle } from '@/hooks/core/use-modal-toggle';
import { useScreenSize } from '@/hooks/core/use-screen-size';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();
  const { modalsMap, toggle: toggleActionOn } = useModalToggle({
    state: false,
  });

  const handle = () => {
    router.push('/about');
    console.log('clicked...');
    toggleActionOn('state');
  };

  const { height, width } = useScreenSize();
  console.group('WelcomePage');
  console.log('screen size ->', height, width);
  console.groupEnd();

  return (
    <>
      <p>Welcome to Next.js Redux Tailwind Skeleton</p>
      <button onClick={handle}>{modalsMap['state'] ? 'Hide' : 'Show'}</button>
      {modalsMap['state'] && <p>State is true</p>}
    </>
  );
}
