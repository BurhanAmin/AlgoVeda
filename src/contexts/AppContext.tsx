import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Simple type definitions for the context
interface User {
  id: string;
  email: string;
  name: string;
  role: 'patient' | 'doctor' | 'admin';
  isActive: boolean;
  isVerified?: boolean;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  isRead: boolean;
  createdAt: string;
}

interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

interface AppContextType {
  currentUser: User | null;
  notifications: Notification[];
  alerts: Alert[];
  unreadNotifications: number;
  isLoading: boolean;
  refreshNotifications: () => Promise<void>;
  refreshAlerts: () => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadUserData = async () => {
    try {
      setIsLoading(true);
      // Mock user data - in real app this would come from authentication
      const user: User = {
        id: 'user-1',
        email: 'aria.patel@example.com',
        name: 'Aria Patel',
        role: 'patient',
        isActive: true
      };
      setCurrentUser(user);
      
      // Mock notifications
      const mockNotifications: Notification[] = [
        {
          id: 'notif-1',
          title: 'Daily Reminder',
          message: 'Time to log your daily health status',
          type: 'info',
          isRead: false,
          createdAt: new Date().toISOString()
        }
      ];
      setNotifications(mockNotifications);
      
      // Mock alerts for doctors
      if (user.role === 'doctor') {
        const mockAlerts: Alert[] = [
          {
            id: 'alert-1',
            title: 'Patient Update',
            message: 'New daily log submitted by Aria Patel',
            type: 'info',
            isRead: false,
            createdAt: new Date().toISOString()
          }
        ];
        setAlerts(mockAlerts);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshNotifications = async () => {
    // Mock refresh - in real app this would fetch from API
    console.log('Refreshing notifications...');
  };

  const refreshAlerts = async () => {
    // Mock refresh - in real app this would fetch from API
    console.log('Refreshing alerts...');
  };

  const markNotificationAsRead = async (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  const value: AppContextType = {
    currentUser,
    notifications,
    alerts,
    unreadNotifications,
    isLoading,
    refreshNotifications,
    refreshAlerts,
    markNotificationAsRead
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};


