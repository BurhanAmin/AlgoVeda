import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  FileText, 
  AlertTriangle, 
  TrendingUp,
  Activity,
  Database,
  Settings
} from "lucide-react";
// Removed mockApi import - using mock data instead
import { useApp } from "@/contexts/AppContext";

interface AdminDashboardProps {
  onNavigate: (screen: string) => void;
}

const AdminDashboard = ({ onNavigate }: AdminDashboardProps) => {
  const { currentUser } = useApp();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalLogs: 0,
    totalRemedies: 0,
    activeAlerts: 0,
    auditLogs: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      // Mock data instead of API calls
      const mockUsers = [
        { id: '1', isActive: true },
        { id: '2', isActive: true },
        { id: '3', isActive: false }
      ];
      const mockAuditLogs = [
        { id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }
      ];

      setStats({
        totalUsers: mockUsers.length,
        activeUsers: mockUsers.filter(u => u.isActive).length,
        totalLogs: 15, // Mock data
        totalRemedies: 8, // Mock data
        activeAlerts: 2, // Mock data
        auditLogs: mockAuditLogs.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const adminStats = [
    { 
      title: "Total Users", 
      value: stats.totalUsers.toString(), 
      icon: Users, 
      trend: "+2", 
      color: "text-blue-600",
      description: "Registered users"
    },
    { 
      title: "Active Users", 
      value: stats.activeUsers.toString(), 
      icon: Activity, 
      trend: "+1", 
      color: "text-green-600",
      description: "Currently active"
    },
    { 
      title: "Daily Logs", 
      value: stats.totalLogs.toString(), 
      icon: FileText, 
      trend: "+5", 
      color: "text-purple-600",
      description: "Submitted today"
    },
    { 
      title: "Active Remedies", 
      value: stats.totalRemedies.toString(), 
      icon: TrendingUp, 
      trend: "+3", 
      color: "text-orange-600",
      description: "In progress"
    },
    { 
      title: "System Alerts", 
      value: stats.activeAlerts.toString(), 
      icon: AlertTriangle, 
      trend: "-1", 
      color: "text-red-600",
      description: "Require attention"
    },
    { 
      title: "Audit Events", 
      value: stats.auditLogs.toString(), 
      icon: Database, 
      trend: "+12", 
      color: "text-gray-600",
      description: "Last 24 hours"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard 🌿</h1>
              <p className="text-primary-foreground/80 mt-1">
                System administration and monitoring
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-white/10 text-white">
                System Healthy
              </Badge>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Shield className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminStats.map((stat, index) => (
            <Card key={index} className="p-6 shadow-sm border-0 bg-card wellness-transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <Badge variant="secondary" className="text-xs bg-primary-light text-primary">
                      {stat.trend}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card className="shadow-sm border-0 bg-card">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold">System Management</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('admin-audit-logs')}
                >
                  <Database className="h-4 w-4 mr-3" />
                  View Audit Logs
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('admin-user-management')}
                >
                  <Users className="h-4 w-4 mr-3" />
                  Manage Users
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('admin-system-health')}
                >
                  <Activity className="h-4 w-4 mr-3" />
                  System Health
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('admin-settings')}
                >
                  <Settings className="h-4 w-4 mr-3" />
                  System Settings
                </Button>
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="shadow-sm border-0 bg-card">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold">Recent System Activity</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">System backup completed</p>
                    <p className="text-xs text-muted-foreground">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New user registration</p>
                    <p className="text-xs text-muted-foreground">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">High memory usage detected</p>
                    <p className="text-xs text-muted-foreground">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Database optimization completed</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* System Status */}
        <Card className="shadow-sm border-0 bg-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold">System Status</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Database className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium text-sm">Database</h4>
                <p className="text-xs text-green-600">Healthy</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium text-sm">API Services</h4>
                <p className="text-xs text-green-600">Operational</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
                <h4 className="font-medium text-sm">Storage</h4>
                <p className="text-xs text-yellow-600">75% Used</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium text-sm">Security</h4>
                <p className="text-xs text-green-600">Secure</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;


