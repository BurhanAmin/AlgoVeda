import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  FileText, 
  Calendar, 
  Bell, 
  Plus, 
  Search,
  MoreVertical,
  TrendingUp,
  Clock,
  CheckCircle,
  UserPlus
} from "lucide-react";
import { getAppointmentsForDoctor } from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";

interface DoctorDashboardProps {
  onNavigate: (screen: string) => void;
}

const DoctorDashboard = ({ onNavigate }: DoctorDashboardProps) => {
  const { currentUser } = useApp();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(true);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    if (!currentUser) return;
    
    try {
      setIsLoadingAppointments(true);
      const response = await getAppointmentsForDoctor(currentUser.id);
      if (response.success) {
        setAppointments(response.appointments);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setIsLoadingAppointments(false);
    }
  };

  const patients = [
    { id: 1, name: "Aria Patel", age: 28, lastVisit: "Today", status: "active", prakriti: "Pitta" },
    { id: 2, name: "Raj Kumar", age: 45, lastVisit: "2 days ago", status: "pending", prakriti: "Vata" },
    { id: 3, name: "Priya Singh", age: 32, lastVisit: "1 week ago", status: "active", prakriti: "Kapha" },
    { id: 4, name: "Amit Sharma", age: 38, lastVisit: "3 days ago", status: "active", prakriti: "Pitta-Kapha" },
  ];

  const stats = [
    { title: "Patients Today", value: "8", icon: Users, trend: "+2", color: "text-primary" },
    { title: "Diet Plans Created", value: "24", icon: FileText, trend: "+5", color: "text-primary" },
    { title: "Consultations", value: "12", icon: Calendar, trend: "+3", color: "text-primary" },
    { title: "Response Rate", value: "94%", icon: TrendingUp, trend: "+1%", color: "text-success" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Good Morning, Dr. Sharma 🌿</h1>
              <p className="text-primary-foreground/80 mt-1">
                Ready to heal with ancient wisdom
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 text-xs">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified Doctor
                </Badge>
                <span className="text-xs text-primary-foreground/70">License: AYU-2024-001</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="secondary" 
                size="sm" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              >
                <Bell className="h-4 w-4 mr-2" />
                3 new
              </Button>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                DS
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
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
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        {/* Today's Appointments */}
        <Card className="shadow-sm border-0 bg-card">
          <div className="p-6 border-b border-border">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Today's Appointments
              </h3>
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary hover:bg-primary-light"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>
          </div>
          <div className="p-6">
            {isLoadingAppointments ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading appointments...</p>
              </div>
            ) : appointments.length > 0 ? (
              <div className="space-y-4">
                {appointments.slice(0, 4).map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{appointment.consultation_type}</h4>
                        <p className="text-sm text-muted-foreground">
                          Patient: Aria Patel • {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                        </p>
                        {appointment.notes && (
                          <p className="text-xs text-muted-foreground mt-1">{appointment.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={appointment.status === 'scheduled' ? 'default' : 'secondary'}
                        className={appointment.status === 'scheduled' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {appointment.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {appointments.length > 4 && (
                  <p className="text-sm text-muted-foreground text-center pt-2">
                    +{appointments.length - 4} more appointments today
                  </p>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <h4 className="font-medium mb-2">No appointments today</h4>
                <p className="text-sm text-muted-foreground">
                  Your schedule is clear for today
                </p>
              </div>
            )}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patients List */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm border-0 bg-card">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Recent Patients</h3>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-border">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => onNavigate('patient-profile')}
                      className="bg-primary hover:bg-primary-hover"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Patient
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {patients.map((patient) => (
                    <div 
                      key={patient.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 wellness-transition hover:bg-secondary cursor-pointer"
                      onClick={() => onNavigate('patient-profile')}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                          <span className="text-primary font-semibold">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Age {patient.age} • {patient.prakriti} dominant
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <Badge 
                            variant={patient.status === 'active' ? 'default' : 'secondary'}
                            className={patient.status === 'active' ? 'bg-primary text-primary-foreground' : ''}
                          >
                            {patient.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {patient.lastVisit}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="p-6 shadow-sm border-0 bg-card">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('doctor-remedy-creator')}
                >
                  <FileText className="h-4 w-4 mr-3" />
                  Create Remedy
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('doctor-patient-logs')}
                >
                  <FileText className="h-4 w-4 mr-3" />
                  Patient Logs
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('doctor-alerts')}
                >
                  <Bell className="h-4 w-4 mr-3" />
                  Alerts
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-border hover:bg-secondary"
                  onClick={() => onNavigate('reports')}
                >
                  <TrendingUp className="h-4 w-4 mr-3" />
                  View Reports
                </Button>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="p-6 shadow-sm border-0 bg-card">
              <h3 className="text-lg font-semibold mb-4">Notifications</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-accent/50">
                  <p className="text-sm font-medium">Aria needs diet adjustment</p>
                  <p className="text-xs text-muted-foreground">Reported increased Pitta symptoms</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/50">
                  <p className="text-sm font-medium">Weekly report ready</p>
                  <p className="text-xs text-muted-foreground">12 patients completed plans</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/50">
                  <p className="text-sm font-medium">New consultation request</p>
                  <p className="text-xs text-muted-foreground">Raj Kumar scheduled for tomorrow</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;