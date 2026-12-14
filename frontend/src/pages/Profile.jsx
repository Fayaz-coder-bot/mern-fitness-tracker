import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../api/user.api';
import { formatDate } from '../utils/formatDate';
import PageHeader from '../components/layout/PageHeader';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const API_BASE = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/api$/, '');

export default function Profile() {
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const handleSave = async (values) => {
    setSaving(true);
    try {
      const res = await userApi.updateProfile({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
      });
      updateUser(res.data.data.user);
      toast.success('Profile updated');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.details?.[0]?.message ||
        'Failed to update profile';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      toast.error('Only JPG, PNG, WEBP, or GIF allowed');
      return;
    }

    // Show local preview
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('profilePic', file);
      const res = await userApi.updateProfileWithPic(formData);
      updateUser(res.data.data.user);
      toast.success('Profile picture updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
      setPreview(null);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const picUrl = preview
    ? preview
    : user?.profilePic
    ? user.profilePic.startsWith('http')
      ? user.profilePic
      : `${API_BASE}${user.profilePic}`
    : null;

  const initials = (user?.name || '?')
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div>
      <PageHeader
        title="Profile"
        subtitle="View and update your personal information"
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Avatar card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 text-center">
          <div className="flex justify-center mb-4">
            {picUrl ? (
              <img
                src={picUrl}
                alt={user?.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-blue-100 dark:border-blue-900/40"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-blue-600 text-white text-3xl font-bold flex items-center justify-center border-4 border-blue-100 dark:border-blue-900/40">
                {initials || '?'}
              </div>
            )}
          </div>
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">
            {user?.name}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {user?.email}
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            loading={uploading}
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : 'Change picture'}
          </Button>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            JPG, PNG, WEBP or GIF. Max 5MB.
          </p>
        </div>

        {/* Edit form */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Personal information
          </h2>

          <form
            onSubmit={handleSubmit(handleSave)}
            className="space-y-4 max-w-md"
            noValidate
          >
            <Input
              label="Full name"
              type="text"
              error={errors.name}
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
            />
            <Input
              label="Email"
              type="email"
              error={errors.email}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: 'Please enter a valid email',
                },
              })}
            />
            <Button type="submit" loading={saving} disabled={saving}>
              Save changes
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Account information
            </h3>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <p>
                <span className="font-medium">Member since:</span>{' '}
                {user?.createdAt ? formatDate(user.createdAt) : '—'}
              </p>
              <p>
                <span className="font-medium">Units:</span>{' '}
                {user?.settings?.units || 'metric'}
              </p>
              <p>
                <span className="font-medium">Notifications:</span>{' '}
                {user?.settings?.notifications ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}