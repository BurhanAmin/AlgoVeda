import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search, Filter, Download, Eye } from "lucide-react";
import { getAuditLogs } from "@/services/mockApi";

interface AdminAuditLogsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const AdminAuditLogs = ({ onBack, onNavigate }: AdminAuditLogsProps) => {
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<string | 'all'>('all');
  const [filterUserType, setFilterUserType] = useState<'all' | 'patient' | 'doctor' | 'admin'>('all');
  const [selectedLog, setSelectedLog] = useState<any>(null);

  useEffect(() => {
    loadAuditLogs();
  }, []);

  const loadAuditLogs = async () => {
    try {
      setIsLoading(true);
      const response = await getAuditLogs(100);
      if (response.success) {
        setAuditLogs(response.logs);
      }
    } catch (error) {
      console.error('Error loading audit logs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resourceType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesUserType = filterUserType === 'all' || log.userType === filterUserType;
    return matchesSearch && matchesAction && matchesUserType;
  });

  const getActionColor = (action: AuditAction) => {
    switch (action) {
      case 'user_login':
      case 'user_logout':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'remedy_created':
      case 'remedy_updated':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'consent_given':
      case 'consent_withdrawn':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'feedback_submitted':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'daily_log_submitted':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'alert_triggered':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case 'patient':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'doctor':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'admin':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatAction = (action: AuditAction) => {
    return action.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const exportLogs = () => {
    const csvContent = [
      ['Timestamp', 'User ID', 'User Type', 'Action', 'Resource Type', 'Resource ID', 'Details'],
      ...filteredLogs.map(log => [
        new Date(log.timestamp).toISOString(),
        log.userId,
        log.userType,
        log.action,
        log.resourceType,
        log.resourceId,
        JSON.stringify(log.details)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading audit logs...</p>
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
              <h1 className="text-2xl font-bold">Audit Logs</h1>
              <p className="text-primary-foreground/80">System activity and user actions</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-white/10 text-white">
                {filteredLogs.length} logs
              </Badge>
              <Button
                onClick={exportLogs}
                variant="secondary"
                className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by user ID, action, or resource..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={filterAction} onValueChange={(value) => setFilterAction(value as AuditAction | 'all')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="user_login">User Login</SelectItem>
                    <SelectItem value="user_logout">User Logout</SelectItem>
                    <SelectItem value="remedy_created">Remedy Created</SelectItem>
                    <SelectItem value="remedy_updated">Remedy Updated</SelectItem>
                    <SelectItem value="consent_given">Consent Given</SelectItem>
                    <SelectItem value="consent_withdrawn">Consent Withdrawn</SelectItem>
                    <SelectItem value="feedback_submitted">Feedback Submitted</SelectItem>
                    <SelectItem value="daily_log_submitted">Daily Log Submitted</SelectItem>
                    <SelectItem value="alert_triggered">Alert Triggered</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-48">
                <Select value={filterUserType} onValueChange={(value) => setFilterUserType(value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by user type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="patient">Patients</SelectItem>
                    <SelectItem value="doctor">Doctors</SelectItem>
                    <SelectItem value="admin">Admins</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audit Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>System Activity Log</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredLogs.length === 0 ? (
              <div className="text-center py-12">
                <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No logs found</h3>
                <p className="text-muted-foreground">
                  No audit logs match your current filters.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Resource</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-sm">
                          {new Date(log.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium text-sm">{log.userId}</div>
                            <Badge variant="outline" className={`text-xs ${getUserTypeColor(log.userType)}`}>
                              {log.userType.toUpperCase()}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`text-xs ${getActionColor(log.action)}`}>
                            {formatAction(log.action)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">{log.resourceType}</div>
                            <div className="text-xs text-muted-foreground">{log.resourceId}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {Object.keys(log.details).length > 0 ? 
                            `${Object.keys(log.details).length} properties` : 
                            'No details'
                          }
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedLog(log)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Log Details Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Audit Log Details</CardTitle>
              <p className="text-sm text-muted-foreground">
                {new Date(selectedLog.timestamp).toLocaleString()}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">User ID</label>
                  <p className="text-sm text-muted-foreground">{selectedLog.userId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">User Type</label>
                  <Badge variant="outline" className={`text-xs ${getUserTypeColor(selectedLog.userType)}`}>
                    {selectedLog.userType.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium">Action</label>
                  <Badge variant="outline" className={`text-xs ${getActionColor(selectedLog.action)}`}>
                    {formatAction(selectedLog.action)}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium">IP Address</label>
                  <p className="text-sm text-muted-foreground">{selectedLog.ipAddress || 'N/A'}</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Resource</label>
                <p className="text-sm text-muted-foreground">
                  {selectedLog.resourceType}: {selectedLog.resourceId}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium">Details</label>
                <pre className="text-xs bg-secondary/50 p-3 rounded-lg overflow-auto max-h-40">
                  {JSON.stringify(selectedLog.details, null, 2)}
                </pre>
              </div>
              
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => setSelectedLog(null)}
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminAuditLogs;


