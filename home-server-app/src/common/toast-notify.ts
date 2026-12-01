import { toast, Bounce } from 'react-toastify';

function notify(message: string) {
  toast(message, {
    position: 'bottom-center',
    autoClose: 2000,
    hideProgressBar: true,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: false,
    progress: undefined,
    theme: 'dark',
    transition: Bounce,
    className: 'text-xl'
  });
}

export default notify;
