import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { feedbackApi } from '../api/feedback.api';
import PageHeader from '../components/layout/PageHeader';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function Support() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { subject: '', message: '' },
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      await feedbackApi.submit({
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      toast.success('Thanks! Your feedback has been submitted.');
      setSubmitted(true);
      reset();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.details?.[0]?.message ||
        'Failed to submit feedback';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Support & Feedback"
        subtitle="We'd love to hear from you"
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Form */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
            Send us a message
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Report a bug, request a feature, or just say hello.
          </p>

          {submitted && (
            <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded text-sm text-green-800 dark:text-green-300">
              ✅ Your message was received. Thank you!
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Subject"
              placeholder="Brief title of your message"
              error={errors.subject}
              {...register('subject', {
                required: 'Subject is required',
                minLength: {
                  value: 3,
                  message: 'Subject must be at least 3 characters',
                },
              })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Message
              </label>
              <textarea
                rows={6}
                placeholder="Describe your issue or feedback in detail..."
                className={`w-full px-3 py-2 rounded-md border ${
                  errors.message
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                } bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2`}
                {...register('message', {
                  required: 'Message is required',
                  minLength: {
                    value: 10,
                    message: 'Message must be at least 10 characters',
                  },
                  maxLength: {
                    value: 5000,
                    message: 'Message must be under 5000 characters',
                  },
                })}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            <Button type="submit" loading={submitting} disabled={submitting}>
              {submitting ? 'Sending...' : 'Submit feedback'}
            </Button>
          </form>
        </div>

        {/* Info sidebar */}
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-5 border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
              💡 Quick tips
            </h3>
            <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1 list-disc list-inside">
              <li>Log workouts consistently to see trends</li>
              <li>Track macros for accurate analytics</li>
              <li>Update weight weekly for best progress charts</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              📧 Contact
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              For urgent issues, email us at{' '}
              <span className="font-medium text-blue-600 dark:text-blue-400">
                support@fitnesstracker.app
              </span>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              We typically respond within 24-48 hours.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              📱 Version
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              MERN Fitness Tracker v1.0.0
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Aptech eProject
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}