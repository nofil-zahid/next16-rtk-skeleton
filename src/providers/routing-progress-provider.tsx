'use client';
import NextTopLoader from 'nextjs-toploader';

const RoutingProgressBar = () => {
  return (
    <NextTopLoader
      color="#9ACD32"
      initialPosition={0.08}
      crawlSpeed={250}
      height={5}
      crawl={true}
      showSpinner={false}
      easing="ease-in-out"
      speed={300}
      shadow="0 0 8px #9ACD32,0 0 4px #2299DD"
    />
  );
};

export default RoutingProgressBar;
