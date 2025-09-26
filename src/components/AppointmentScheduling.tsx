import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Calendar, Clock, User, CheckCircle } from "lucide-react";
import { createAppointment, getAvailableTimeSlots } from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

interface AppointmentSchedulingProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const AppointmentScheduling = ({ onBack, onNavigate }: AppointmentSchedulingProps) => {
  const { currentUser } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingTimeSlots, setIsLoadingTimeSlots] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [timeSlots, setTimeSlots] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    consultation_type: "",
    date: "",
    time: "",
    notes: ""
  });

  const consultationTypes = [
    "Initial Consultation",
    "Follow-up",
    "Emergency Consultation",
    "Diet Consultation",
    "Lifestyle Consultation",
    "Remedy Review"
  ];

  const handleDateChange = async (date: string) => {
    setSelectedDate(date);
    setFormData(prev => ({ ...prev, date, time: "" }));
    
    if (date && currentUser) {
      setIsLoadingTimeSlots(true);
      try {
        const response = await getAvailableTimeSlots(date, 'user-2'); // Default doctor ID
        if (response.success) {
          setTimeSlots(response.timeSlots);
        }
      } catch (error) {
        console.error('Error loading time slots:', error);
        toast.error("Failed to load available time slots");
      } finally {
        setIsLoadingTimeSlots(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!formData.consultation_type || !formData.date || !formData.time) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const appointmentData = {
        patient_id: currentUser.id,
        doctor_id: 'user-2', // Default doctor ID
        consultation_type: formData.consultation_type,
        date: formData.date,
        time: formData.time,
        notes: formData.notes
      };

      const response = await createAppointment(appointmentData);
      if (response.success) {
        toast.success("Appointment scheduled successfully!");
        onNavigate('patient-dashboard');
      } else {
        toast.error("Failed to schedule appointment");
      }
    } catch (error) {
      toast.error("Failed to schedule appointment");
      console.error('Error scheduling appointment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
          <h1 className="text-3xl font-bold">Schedule Appointment</h1>
          <p className="text-primary-foreground/80 mt-2">
            Book your consultation with our Ayurveda experts
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg border-0 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Appointment Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Consultation Type */}
              <div className="space-y-2">
                <Label htmlFor="consultation_type">Consultation Type</Label>
                <Select
                  value={formData.consultation_type}
                  onValueChange={(value) => updateFormData('consultation_type', value)}
                >
                  <SelectTrigger className="h-12 border-border focus:ring-primary">
                    <SelectValue placeholder="Select consultation type" />
                  </SelectTrigger>
                  <SelectContent>
                    {consultationTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Select Date */}
              <div className="space-y-2">
                <Label htmlFor="date">Select Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    min={today}
                    className="pl-10 h-12 border-border focus:ring-primary"
                    required
                  />
                </div>
              </div>

              {/* Select Time */}
              <div className="space-y-2">
                <Label htmlFor="time">Select Time</Label>
                {isLoadingTimeSlots ? (
                  <div className="flex items-center justify-center p-8">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-sm text-muted-foreground">Loading available time slots...</p>
                    </div>
                  </div>
                ) : timeSlots.length > 0 ? (
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {timeSlots.map((slot) => (
                      <Button
                        key={slot.time}
                        type="button"
                        variant={formData.time === slot.time ? "default" : "outline"}
                        disabled={!slot.available}
                        onClick={() => updateFormData('time', slot.time)}
                        className={`h-12 text-sm ${
                          !slot.available 
                            ? 'opacity-50 cursor-not-allowed' 
                            : formData.time === slot.time 
                            ? 'bg-primary text-primary-foreground' 
                            : 'hover:bg-primary-light'
                        }`}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {slot.time}
                      </Button>
                    ))}
                  </div>
                ) : selectedDate ? (
                  <div className="text-center p-8 text-muted-foreground">
                    <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No available time slots for this date</p>
                  </div>
                ) : (
                  <div className="text-center p-8 text-muted-foreground">
                    <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Please select a date to view available time slots</p>
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  Each consultation is 45 minutes long
                </p>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => updateFormData('notes', e.target.value)}
                  placeholder="Any specific concerns or questions you'd like to discuss..."
                  className="min-h-[100px] border-border focus:ring-primary"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-medium wellness-transition"
                  disabled={isLoading || !formData.consultation_type || !formData.date || !formData.time}
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Schedule Appointment
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Appointment Info */}
        <Card className="mt-6 shadow-lg border-0 bg-card">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Dr. Rajesh Sharma</h3>
                <p className="text-muted-foreground mb-2">
                  Ayurvedic Medicine Specialist
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 15+ years of experience in Ayurvedic treatments</p>
                  <p>• Specializes in digestive health and lifestyle management</p>
                  <p>• Available Monday to Friday, 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AppointmentScheduling;
