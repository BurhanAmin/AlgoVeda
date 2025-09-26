import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Activity, Clock, Flame } from "lucide-react";
import mockApi from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

interface ExerciseFormProps {
  onBack: () => void;
}

const exerciseCategories = {
  "Cardio": [
    "Running", "Walking", "Cycling", "Swimming", "Rowing", "Elliptical", 
    "Stair Climbing", "Jump Rope", "Dancing", "Aerobics", "HIIT"
  ],
  "Strength Training": [
    "Weight Lifting", "Bodyweight Exercises", "Resistance Bands", "Kettlebell",
    "CrossFit", "Powerlifting", "Calisthenics", "Pilates", "Yoga"
  ],
  "Sports": [
    "Basketball", "Soccer", "Tennis", "Badminton", "Volleyball", "Cricket",
    "Golf", "Baseball", "Hockey", "Rugby", "Boxing", "Martial Arts"
  ],
  "Outdoor Activities": [
    "Hiking", "Rock Climbing", "Kayaking", "Surfing", "Skiing", "Snowboarding",
    "Skateboarding", "Roller Skating", "Gardening", "Yard Work"
  ],
  "Flexibility & Recovery": [
    "Stretching", "Yoga", "Tai Chi", "Meditation", "Breathing Exercises",
    "Foam Rolling", "Massage", "Sauna", "Hot Bath"
  ]
};

export default function ExerciseForm({ onBack }: ExerciseFormProps) {
  const { currentUser } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedExercise, setSelectedExercise] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [caloriesBurned, setCaloriesBurned] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedExercise || !duration || !caloriesBurned) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await mockApi.recordExercise({
        userId: currentUser?.id || "",
        exercise: selectedExercise,
        category: selectedCategory,
        duration: parseInt(duration),
        caloriesBurned: parseInt(caloriesBurned),
        date: new Date().toISOString()
      });
      
      toast.success("Exercise recorded successfully!");
      onBack();
    } catch (error) {
      toast.error("Failed to record exercise");
      console.error("Error recording exercise:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAvailableExercises = () => {
    if (!selectedCategory) return [];
    return exerciseCategories[selectedCategory as keyof typeof exerciseCategories] || [];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-green-600" />
            <h1 className="text-2xl font-bold text-gray-900">Record Exercise</h1>
          </div>
        </div>

        {/* Exercise Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              Exercise Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Exercise Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Exercise Category</Label>
                <Select value={selectedCategory} onValueChange={(value) => {
                  setSelectedCategory(value);
                  setSelectedExercise(""); // Reset exercise when category changes
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select exercise category" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(exerciseCategories).map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Exercise Selection */}
              <div className="space-y-2">
                <Label htmlFor="exercise">Exercise</Label>
                <Select 
                  value={selectedExercise} 
                  onValueChange={setSelectedExercise}
                  disabled={!selectedCategory}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select specific exercise" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableExercises().map((exercise) => (
                      <SelectItem key={exercise} value={exercise}>
                        {exercise}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <Label htmlFor="duration" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Duration (minutes)
                </Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  max="300"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g., 30"
                  required
                />
              </div>

              {/* Calories Burned */}
              <div className="space-y-2">
                <Label htmlFor="calories" className="flex items-center gap-2">
                  <Flame className="h-4 w-4" />
                  Calories Burned
                </Label>
                <Input
                  id="calories"
                  type="number"
                  min="1"
                  max="2000"
                  value={caloriesBurned}
                  onChange={(e) => setCaloriesBurned(e.target.value)}
                  placeholder="e.g., 250"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Recording..." : "Record Exercise"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Exercise Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Exercise Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Aim for at least 30 minutes of moderate exercise daily</p>
              <p>• Mix cardio, strength training, and flexibility exercises</p>
              <p>• Listen to your body and rest when needed</p>
              <p>• Stay hydrated before, during, and after exercise</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
