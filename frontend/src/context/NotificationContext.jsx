import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { notificationApi } from '../api/notification.api';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setUnreadCount(0);
      setNotifications([]);
      return;
    }
    try {
      setLoading(true);
      const [countRes, listRes] = await Promise.all([
        notificationApi.unreadCount(),
        notificationApi.list({ limit: 20 }),
      ]);
      setUnreadCount(countRes.data.data.unreadCount);
      setNotifications(listRes.data.data.items);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markRead = async (id) => {
    await notificationApi.markRead(id);
    await refresh();
  };

  const markAllRead = async () => {
    await notificationApi.markAllRead();
    await refresh();
  };

  return (
    <NotificationContext.Provider
      value={{ unreadCount, notifications, loading, refresh, markRead, markAllRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
}