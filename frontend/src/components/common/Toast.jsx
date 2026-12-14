import { toast } from 'react-toastify';

// Thin wrapper so the rest of the app uses a single import
export const showSuccess = (msg) => toast.success(msg);
export const showError = (msg) => toast.error(msg);
export const showInfo = (msg) => toast.info(msg);

const Toast = {
  success: showSuccess,
  error: showError,
  info: showInfo,
};

export default Toast;