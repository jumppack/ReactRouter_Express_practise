import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (type: NotificationType, message: string) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const addNotification = useCallback((type: NotificationType, message: string) => {
    // 💡 INTERVIEW: useId is NOT good for generating keys for dynamically added items in a list.
    // useId is for generating stable IDs for accessibility connecting labels and inputs.
    // For list items, use crypto.randomUUID() or a unique database ID.
    const id = crypto.randomUUID();
    
    setNotifications((prev) => [...prev, { id, type, message }]);

    // Auto-remove after 5 seconds
    // 💡 INTERVIEW: Note how we don't need to put `notifications` in the dependency array
    // because we use the functional update form of setNotifications above.
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  }, [removeNotification]);

  const value = useMemo(() => ({
    notifications,
    addNotification,
    removeNotification
  }), [notifications, addNotification, removeNotification]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
