import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useGoogleLogin } from '@react-oauth/google';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/auth.api';
import Input from '../components/common/Input';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const { data } = await authApi.register({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        consent: values.consent,
      });
      login(data.data.user, data.data.token);
      toast.success('Account created successfully!');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setGoogleLoading(true);
      try {
        const { data } = await authApi.googleLogin({
          accessToken: tokenResponse.access_token,
        });
        login(data.data.user, data.data.token);
        toast.success('Account created with Google!');
        navigate('/dashboard', { replace: true });
      } catch (err) {
        toast.error(err.response?.data?.message || 'Google Auth failed');
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => toast.error('Google Auth Failed'),
  });

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
        Create account
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Start your journey to a healthier you.
      </p>

      {/* ✅ CUSTOM GOOGLE BUTTON */}
      <button
        type="button"
        onClick={() => handleGoogleLogin()}
        disabled={googleLoading}
        className="w-full py-3.5 px-4 mb-6 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white font-bold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {googleLoading ? 'Connecting to Google...' : 'Sign up with Google'}
      </button>

      {/* Divider */}
      <div className="relative flex items-center justify-center mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
        </div>
        <div className="relative px-4 bg-white dark:bg-[#0B1120] text-xs font-semibold text-slate-400 uppercase">
          Or register with email
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input label="Full Name" placeholder="John Doe" error={errors.name} {...register('name', { required: 'Name is required' })} />
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email} {...register('email', { required: 'Email is required' })} />
        <Input label="Password" type="password" placeholder="Min 6 characters" error={errors.password} {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Too short' } })} />
        <Input label="Confirm Password" type="password" placeholder="Re-enter password" error={errors.confirmPassword} {...register('confirmPassword', { validate: v => v === password || 'Passwords do not match' })} />

        <label className="flex items-start gap-3 mt-4 cursor-pointer">
          <input type="checkbox" className="mt-1 w-4 h-4" {...register('consent', { required: 'Required' })} />
          <span className="text-sm text-slate-600 dark:text-slate-400">
            I consent to the processing of my fitness data.
          </span>
        </label>
        {errors.consent && <p className="text-xs font-bold text-red-500">{errors.consent.message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 px-6 mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-70"
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-blue-600 hover:text-blue-500">
          Sign in
        </Link>
      </div>
    </div>
  );
}