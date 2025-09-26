import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Bell, AlertCircle, CheckCircle, Clock, MessageSquare } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const NotificationBanner = () => {
  const { notifications, unreadNotifications, markNotificationAsRead } = useApp();
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<any>(null);

  useEffect(() => {
    // Show notification banner if there are unread notifications
    if (unreadNotifications > 0 && notifications.length > 0) {
      const unreadNotification = notifications.find(n => !n.isRead);
      if (unreadNotification) {
        setCurrentNotification(unreadNotification);
        setIsVisible(true);
      }
    }
  }, [unreadNotifications, notifications]);

  const handleDismiss = async () => {
    if (currentNotification) {
      await markNotificationAsRead(currentNotification.id);
    }
    setIsVisible(false);
    setCurrentNotification(null);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reminder':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'alert':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'consent_required':
        return <CheckCircle className="h-4 w-4 text-yellow-500" />;
      case 'feedback_received':
        return <MessageSquare className="h-4 w-4 text-green-500" />;
      case 'remedy_updated':
        return <Bell className="h-4 w-4 text-purple-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'reminder':
        return 'border-blue-200 bg-blue-50';
      case 'alert':
        return 'border-red-200 bg-red-50';
      case 'consent_required':
        return 'border-yellow-200 bg-yellow-50';
      case 'feedback_received':
        return 'border-green-200 bg-green-50';
      case 'remedy_updated':
        return 'border-purple-200 bg-purple-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  if (!isVisible || !currentNotification) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <Card className={`shadow-lg border-2 ${getNotificationColor(currentNotification.type)}`}>
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              {getNotificationIcon(currentNotification.type)}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-sm">{currentNotification.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {currentNotification.type.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {currentNotification.message}
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={handleDismiss}
                  >
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={handleDismiss}
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className="h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotificationBanner;


