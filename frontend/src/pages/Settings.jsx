import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { userApi } from '../api/user.api';
import { exportApi } from '../api/export.api';
import { UNITS, THEMES } from '../utils/constants';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function Settings() {
  const { user, updateUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const [units, setUnits] = useState(user?.settings?.units || 'metric');
  const [selectedTheme, setSelectedTheme] = useState(user?.settings?.theme || 'light');
  const [notifications, setNotifications] = useState(
    user?.settings?.notifications ?? true
  );
  const [saving, setSaving] = useState(false);

  const [exporting, setExporting] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (user?.settings) {
      setUnits(user.settings.units || 'metric');
      setSelectedTheme(user.settings.theme || 'light');
      setNotifications(user.settings.notifications ?? true);
    }
  }, [user]);

  // Sync theme context when selector changes
  useEffect(() => {
    if (selectedTheme !== theme) setTheme(selectedTheme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTheme]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await userApi.updateSettings({
        units,
        theme: selectedTheme,
        notifications,
      });
      updateUser(res.data.data.user);
      toast.success('Settings saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async (type) => {
    setExporting(type);
    try {
      if (type === 'workouts') await exportApi.workoutsCSV();
      else if (type === 'nutrition') await exportApi.nutritionCSV();
      else if (type === 'progress') await exportApi.progressCSV();
      else if (type === 'pdf') await exportApi.reportPDF();
      toast.success('Download started');
    } catch (err) {
      toast.error('Export failed. Please try again.');
    } finally {
      setExporting('');
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await userApi.deleteAccount();
      toast.success('Account and all data deleted');
      logout();
      navigate('/login', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete account');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Manage your preferences and account"
      />

      {/* Preferences */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 mb-4">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Preferences
        </h2>

        <div className="space-y-4 max-w-md">
          <Select
            label="Units"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            options={UNITS}
          />
          <Select
            label="Theme"
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value)}
            options={THEMES}
          />

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Enable notifications
            </label>
            <button
              type="button"
              onClick={() => setNotifications((n) => !n)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                notifications ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label="Toggle notifications"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="pt-2">
            <Button onClick={handleSave} loading={saving} disabled={saving}>
              Save preferences
            </Button>
          </div>
        </div>
      </div>

      {/* Data export */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5 mb-4">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
          Export your data
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Download your fitness data as CSV or get a full PDF report
        </p>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => handleExport('workouts')}
            loading={exporting === 'workouts'}
            disabled={!!exporting}
          >
            📋 Workouts CSV
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleExport('nutrition')}
            loading={exporting === 'nutrition'}
            disabled={!!exporting}
          >
            🍽️ Nutrition CSV
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleExport('progress')}
            loading={exporting === 'progress'}
            disabled={!!exporting}
          >
            📊 Progress CSV
          </Button>
          <Button
            onClick={() => handleExport('pdf')}
            loading={exporting === 'pdf'}
            disabled={!!exporting}
          >
            📄 Full PDF Report
          </Button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border-2 border-red-200 dark:border-red-900/50 p-5">
        <h2 className="font-semibold text-red-600 dark:text-red-400 mb-1">
          Danger Zone
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setDeleteOpen(true)}>
          Delete my account
        </Button>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete your account?"
        message="This will permanently delete your account and ALL your workouts, nutrition logs, progress entries, and notifications. This cannot be undone."
        confirmText="Yes, delete everything"
        onConfirm={handleDeleteAccount}
        onCancel={() => setDeleteOpen(false)}
        loading={deleting}
        danger
      />
    </div>
  );
}