export const required = (msg = 'This field is required') => ({
  required: msg,
});

export const minLength = (n, msg) => ({
  minLength: { value: n, message: msg || `Minimum ${n} characters required` },
});

export const maxLength = (n, msg) => ({
  maxLength: { value: n, message: msg || `Maximum ${n} characters allowed` },
});

export const emailPattern = {
  value: /^\S+@\S+\.\S+$/,
  message: 'Invalid email address',
};

export const minValue = (n, msg) => ({
  min: { value: n, message: msg || `Minimum value is ${n}` },
});

export const positiveNumber = (msg = 'Must be a positive number') => ({
  validate: (v) => v === '' || Number(v) >= 0 || msg,
});