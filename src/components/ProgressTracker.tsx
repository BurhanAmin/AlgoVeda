import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Activity, Flame, Target, Settings } from "lucide-react";
import mockApi from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";

interface ProgressTrackerProps {
  onBack: () => void;
}

interface ExerciseData {
  id: string;
  userId: string;
  exercise: string;
  category: string;
  duration: number;
  caloriesBurned: number;
  date: string;
}

interface DailyProgress {
  totalMinutes: number;
  totalCalories: number;
  moveGoal: number;
  calorieGoal: number;
}

export default function ProgressTracker({ onBack }: ProgressTrackerProps) {
  const { currentUser } = useApp();
  const [exercises, setExercises] = useState<ExerciseData[]>([]);
  const [progress, setProgress] = useState<DailyProgress>({
    totalMinutes: 0,
    totalCalories: 0,
    moveGoal: 30,
    calorieGoal: 500
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isEditingGoals, setIsEditingGoals] = useState(false);
  const [tempMoveGoal, setTempMoveGoal] = useState(30);
  const [tempCalorieGoal, setTempCalorieGoal] = useState(500);

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const exerciseData = await mockApi.getExercisesForUser(currentUser?.id || "");
      const todayExercises = exerciseData.filter(ex => ex.date.startsWith(today));
      
      const totalMinutes = todayExercises.reduce((sum, ex) => sum + ex.duration, 0);
      const totalCalories = todayExercises.reduce((sum, ex) => sum + ex.caloriesBurned, 0);
      
      setExercises(todayExercises);
      setProgress(prev => ({
        ...prev,
        totalMinutes,
        totalCalories
      }));
    } catch (error) {
      console.error("Error loading progress data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveGoals = () => {
    setProgress(prev => ({
      ...prev,
      moveGoal: tempMoveGoal,
      calorieGoal: tempCalorieGoal
    }));
    setIsEditingGoals(false);
    // In a real app, you'd save these to the backend
    mockApi.updateUserGoals(currentUser?.id || "", tempMoveGoal, tempCalorieGoal);
  };

  const moveProgress = Math.min((progress.totalMinutes / progress.moveGoal) * 100, 100);
  const calorieProgress = Math.min((progress.totalCalories / progress.calorieGoal) * 100, 100);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-8 w-8 text-green-600 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Loading progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              ← Back to Dashboard
            </Button>
            <div className="flex items-center gap-2">
              <Target className="h-6 w-6 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">Progress Tracker</h1>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditingGoals(!isEditingGoals)}
            className="flex items-center gap-2"
          >
            <Settings className="h-4 w-4" />
            Edit Goals
          </Button>
        </div>

        {/* Goals Editor */}
        {isEditingGoals && (
          <Card className="mb-6 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg">Edit Daily Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="moveGoal">Move Goal (minutes)</Label>
                  <Input
                    id="moveGoal"
                    type="number"
                    min="5"
                    max="180"
                    value={tempMoveGoal}
                    onChange={(e) => setTempMoveGoal(parseInt(e.target.value) || 30)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="calorieGoal">Calorie Goal</Label>
                  <Input
                    id="calorieGoal"
                    type="number"
                    min="100"
                    max="2000"
                    value={tempCalorieGoal}
                    onChange={(e) => setTempCalorieGoal(parseInt(e.target.value) || 500)}
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleSaveGoals} className="bg-green-600 hover:bg-green-700">
                  Save Goals
                </Button>
                <Button variant="outline" onClick={() => setIsEditingGoals(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress Circles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Move Goal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-600" />
                Move Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#16a34a"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - moveProgress / 100)}`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {progress.totalMinutes}
                      </div>
                      <div className="text-sm text-gray-600">minutes</div>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  Goal: {progress.moveGoal} minutes
                </div>
                <Progress value={moveProgress} className="mt-2" />
              </div>
            </CardContent>
          </Card>

          {/* Calorie Counter */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                Calories Burned
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#f97316"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - calorieProgress / 100)}`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {progress.totalCalories}
                      </div>
                      <div className="text-sm text-gray-600">calories</div>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  Goal: {progress.calorieGoal} calories
                </div>
                <Progress value={calorieProgress} className="mt-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Exercises */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Exercises</CardTitle>
          </CardHeader>
          <CardContent>
            {exercises.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No exercises recorded today</p>
                <p className="text-sm">Start your fitness journey by recording your first exercise!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {exercises.map((exercise) => (
                  <div key={exercise.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Activity className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="font-medium">{exercise.exercise}</div>
                        <div className="text-sm text-gray-600">{exercise.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Activity className="h-4 w-4 text-gray-500" />
                        {exercise.duration} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="h-4 w-4 text-orange-500" />
                        {exercise.caloriesBurned} cal
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
