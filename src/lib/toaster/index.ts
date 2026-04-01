import { toast, ToastOptions } from 'react-toastify';
import { ToastType } from '@/types/component';
import { isClientSideComponent } from '@/utils/general';

export const showToast = ({ text, type, position }: ToastType) => {
  if (!isClientSideComponent()) {
    console.error('Cannot show toast in server components ...');
    return;
  }

  const toastDefaultSetting: ToastOptions = {
    position,
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: false,
    progress: undefined,
  };

  if (type !== 'default') {
    toast[type](text, toastDefaultSetting);
  } else {
    toast(text, toastDefaultSetting);
  }
};
