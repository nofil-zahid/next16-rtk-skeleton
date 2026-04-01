import AuthProvider from './auth-provider';
import RoutingProgressBar from './routing-progress-provider';
import ReduxStoreProvider from './store-provider';
import ToastProvider from './toast-provider';
import { ReactComponentChildren } from '@/types/component';

const Providers = ({ children }: ReactComponentChildren) => {
  return (
    <>
      <RoutingProgressBar />
      <AuthProvider>
        <ReduxStoreProvider>
          {children}
          <ToastProvider />
        </ReduxStoreProvider>
      </AuthProvider>
    </>
  );
};

export default Providers;
