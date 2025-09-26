import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, AlertTriangle, CheckCircle, Clock, User } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

// Simple Alert type definition
interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error';
  severity: 'low' | 'medium' | 'high' | 'critical';
  isRead: boolean;
  createdAt: string;
  patientId?: string;
  remedyId?: string;
}

interface DoctorAlertsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const DoctorAlerts = ({ onBack, onNavigate }: DoctorAlertsProps) => {
  const { currentUser } = useApp();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    if (!currentUser) return;
    
    try {
      setIsLoading(true);
      // Mock alerts data
      const mockAlerts: Alert[] = [
        {
          id: 'alert-1',
          title: 'Patient Update',
          message: 'New daily log submitted by Aria Patel',
          type: 'info',
          severity: 'low',
          isRead: false,
          createdAt: '2024-03-15T09:00:00Z',
          patientId: 'user-1'
        },
        {
          id: 'alert-2',
          title: 'Remedy Feedback',
          message: 'Patient reported side effects with Pitta Pacifying Tea',
          type: 'warning',
          severity: 'high',
          isRead: false,
          createdAt: '2024-03-14T16:30:00Z',
          patientId: 'user-1',
          remedyId: 'remedy-1'
        },
        {
          id: 'alert-3',
          title: 'Overdue Log',
          message: 'Patient has not submitted daily log for 2 days',
          type: 'error',
          severity: 'medium',
          isRead: true,
          createdAt: '2024-03-13T10:00:00Z',
          patientId: 'user-1'
        }
      ];
      setAlerts(mockAlerts);
    } catch (error) {
      console.error('Error loading alerts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolveAlert = async (alertId: string) => {
    if (!currentUser) return;
    
    try {
      // Mock resolve alert - just remove it from the list
      setAlerts(prev => prev.filter(alert => alert.id !== alertId));
      toast.success("Alert resolved successfully!");
    } catch (error) {
      toast.error("Failed to resolve alert");
      console.error('Error resolving alert:', error);
    }
  };

  const getSeverityIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'low':
        return <AlertTriangle className="h-4 w-4 text-blue-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAlertTypeIcon = (type: Alert['type']) => {
    switch (type) {
      case 'contraindication':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'side_effect':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'overdue_log':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'consent_expired':
        return <User className="h-4 w-4 text-blue-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />;
    }
  };

  const unresolvedAlerts = alerts.filter(alert => !alert.isResolved);
  const resolvedAlerts = alerts.filter(alert => alert.isResolved);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading alerts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">Alerts & Notifications</h1>
              <p className="text-primary-foreground/80">Monitor patient alerts and system notifications</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-white/10 text-white">
                {unresolvedAlerts.length} active
              </Badge>
              <Badge variant="secondary" className="bg-white/10 text-white">
                {resolvedAlerts.length} resolved
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Active Alerts */}
        {unresolvedAlerts.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Active Alerts ({unresolvedAlerts.length})
            </h2>
            <div className="space-y-4">
              {unresolvedAlerts.map((alert) => (
                <Card key={alert.id} className="shadow-sm border-0 bg-card border-l-4 border-l-red-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2 mb-2">
                          {getSeverityIcon(alert.severity)}
                          {alert.title}
                          <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.type.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mb-2">
                          {alert.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            Patient: Aria Patel
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(alert.createdAt).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleResolveAlert(alert.id)}
                        size="sm"
                        className="bg-primary hover:bg-primary-hover text-primary-foreground"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Resolve
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Resolved Alerts */}
        {resolvedAlerts.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Resolved Alerts ({resolvedAlerts.length})
            </h2>
            <div className="space-y-4">
              {resolvedAlerts.map((alert) => (
                <Card key={alert.id} className="shadow-sm border-0 bg-card opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          {alert.title}
                          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                            RESOLVED
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.type.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mb-2">
                          {alert.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            Patient: Aria Patel
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Created: {new Date(alert.createdAt).toLocaleString()}
                          </div>
                          {alert.resolvedAt && (
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Resolved: {new Date(alert.resolvedAt).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* No Alerts */}
        {alerts.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No alerts</h3>
              <p className="text-muted-foreground">
                All systems are running smoothly. No patient alerts or notifications at this time.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DoctorAlerts;


