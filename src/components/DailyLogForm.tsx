import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, Save, Calendar } from "lucide-react";
import { mockApi } from "@/mocks/services";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

interface DailyLogFormProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const DailyLogForm = ({ onBack, onNavigate }: DailyLogFormProps) => {
  const { currentUser } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    sleep: { hours: 7, quality: 'good' },
    mood: 'calm',
    energy: 5,
    symptoms: '',
    diet: { meals: [], water: 6 },
    exercise: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setIsSubmitting(true);
    try {
      const logData = {
        patientId: currentUser.id,
        date: new Date().toISOString().split('T')[0],
        logType: 'daily_log' as const,
        data: formData
      };

      await mockApi.submitDailyLog(currentUser.id, logData);
      toast.success("Daily log submitted successfully!");
      onNavigate('patient-dashboard');
    } catch (error) {
      toast.error("Failed to submit daily log");
      console.error('Error submitting log:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateNestedData = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof typeof prev],
        [field]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-4xl mx-auto">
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
              <h1 className="text-2xl font-bold">Daily Health Log</h1>
              <p className="text-primary-foreground/80">Track your daily wellness journey</p>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Sleep Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🌙 Sleep Quality
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sleep-hours">Hours of Sleep</Label>
                  <Input
                    id="sleep-hours"
                    type="number"
                    min="0"
                    max="12"
                    step="0.5"
                    value={formData.sleep.hours}
                    onChange={(e) => updateNestedData('sleep', 'hours', parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="sleep-quality">Sleep Quality</Label>
                  <Select 
                    value={formData.sleep.quality} 
                    onValueChange={(value) => updateNestedData('sleep', 'quality', value)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mood & Energy Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                😊 Mood & Energy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="mood">Current Mood</Label>
                  <Select 
                    value={formData.mood} 
                    onValueChange={(value) => updateFormData('mood', value)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excited">Excited</SelectItem>
                      <SelectItem value="happy">Happy</SelectItem>
                      <SelectItem value="calm">Calm</SelectItem>
                      <SelectItem value="neutral">Neutral</SelectItem>
                      <SelectItem value="anxious">Anxious</SelectItem>
                      <SelectItem value="sad">Sad</SelectItem>
                      <SelectItem value="angry">Angry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Energy Level: {formData.energy}/10</Label>
                  <Slider
                    value={[formData.energy]}
                    onValueChange={(value) => updateFormData('energy', value[0])}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Symptoms Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🩺 Symptoms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Describe any symptoms you're experiencing today..."
                value={formData.symptoms}
                onChange={(e) => updateFormData('symptoms', e.target.value)}
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>

          {/* Diet Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🍽️ Diet & Hydration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Water Intake (glasses)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="20"
                    value={formData.diet.water}
                    onChange={(e) => updateNestedData('diet', 'water', parseInt(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Meals Consumed</Label>
                  <Select 
                    value={formData.diet.meals.join(',')} 
                    onValueChange={(value) => updateNestedData('diet', 'meals', value.split(',').filter(Boolean))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select meals" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                      <SelectItem value="snacks">Snacks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exercise Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🏃 Exercise & Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Describe your physical activity today..."
                value={formData.exercise}
                onChange={(e) => updateFormData('exercise', e.target.value)}
                className="min-h-[80px]"
              />
            </CardContent>
          </Card>

          {/* Notes Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📝 Additional Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Any additional observations or notes..."
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                className="min-h-[80px]"
              />
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary-hover"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Submit Log
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DailyLogForm;


