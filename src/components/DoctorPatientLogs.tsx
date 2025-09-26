import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Calendar, User, FileText, MessageSquare } from "lucide-react";
import { getDailyLogsForDoctor } from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

interface DoctorPatientLogsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const DoctorPatientLogs = ({ onBack, onNavigate }: DoctorPatientLogsProps) => {
  const { currentUser } = useApp();
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState('all');
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [doctorNotes, setDoctorNotes] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    if (!currentUser) return;
    
    try {
      setIsLoading(true);
      const response = await getDailyLogsForDoctor(currentUser.id);
      if (response.success) {
        setLogs(response.logs);
      }
    } catch (error) {
      console.error('Error loading logs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.symptoms?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.exercise?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.notes?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPatient = selectedPatient === 'all' || log.patient_id === selectedPatient;
    return matchesSearch && matchesPatient;
  });

  const handleAddNotes = async (logId: string) => {
    try {
      // In a real app, this would update the log with doctor notes
      toast.success("Notes added successfully!");
      setSelectedLog(null);
      setDoctorNotes('');
    } catch (error) {
      toast.error("Failed to add notes");
    }
  };

  const formatLogData = (log: any) => {
    const sections = [];
    
    if (log.sleep) {
      sections.push(`Sleep: ${log.sleep.hours}h (${log.sleep.quality})`);
    }
    if (log.mood) {
      sections.push(`Mood: ${log.mood}`);
    }
    if (log.energy) {
      sections.push(`Energy: ${log.energy}/10`);
    }
    if (log.symptoms) {
      sections.push(`Symptoms: ${log.symptoms}`);
    }
    if (log.diet) {
      sections.push(`Diet: ${log.diet.meals?.join(', ') || 'No meals'}, Water: ${log.diet.water} glasses`);
    }
    if (log.exercise) {
      sections.push(`Exercise: ${log.exercise}`);
    }
    if (log.notes) {
      sections.push(`Notes: ${log.notes}`);
    }
    
    return sections;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading patient logs...</p>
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
              <h1 className="text-2xl font-bold">Patient Daily Logs</h1>
              <p className="text-primary-foreground/80">Review patient health logs and add notes</p>
            </div>
            <Badge variant="secondary" className="bg-white/10 text-white">
              {logs.length} logs
            </Badge>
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
                    placeholder="Search logs by symptoms, exercise, or notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by patient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Patients</SelectItem>
                    <SelectItem value="user-1">Aria Patel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logs List */}
        {filteredLogs.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No logs found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedPatient !== 'all' 
                  ? 'No logs match your current filters.' 
                  : 'No patient logs have been submitted yet.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <Card key={log.id} className="shadow-sm border-0 bg-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-primary" />
                        Aria Patel
                        <Badge variant="outline" className="text-xs">
                          DAILY LOG
                        </Badge>
                      </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(log.created_at).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            Submitted: {new Date(log.created_at).toLocaleString()}
                          </div>
                        </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedLog(log)}
                    >
                      Add Notes
                    </Button>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    {formatLogData(log).map((section, index) => (
                      <div key={index} className="text-sm">
                        <span className="font-medium text-foreground">{section}</span>
                      </div>
                    ))}
                    
                    {log.doctorNotes && (
                      <div className="pt-3 border-t border-border">
                        <h4 className="font-medium text-sm mb-1">Doctor Notes:</h4>
                        <p className="text-sm text-muted-foreground">{log.doctorNotes}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add Notes Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Add Doctor Notes</CardTitle>
              <p className="text-sm text-muted-foreground">
                Add notes for {new Date(selectedLog.date).toLocaleDateString()} log
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Notes</label>
                <Textarea
                  placeholder="Add your observations and recommendations..."
                  value={doctorNotes}
                  onChange={(e) => setDoctorNotes(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>
              <div className="flex justify-end space-x-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedLog(null);
                    setDoctorNotes('');
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleAddNotes(selectedLog.id)}
                  disabled={!doctorNotes.trim()}
                  className="bg-primary hover:bg-primary-hover text-primary-foreground"
                >
                  Add Notes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DoctorPatientLogs;
