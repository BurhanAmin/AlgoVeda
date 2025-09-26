import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Star, MessageSquare } from "lucide-react";
import { mockApi } from "@/mocks/services";
import { useApp } from "@/contexts/AppContext";
import { Remedy } from "@/mocks/types";
import { toast } from "sonner";

interface RemedyFeedbackProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const RemedyFeedback = ({ onBack, onNavigate }: RemedyFeedbackProps) => {
  const { currentUser } = useApp();
  const [remedy, setRemedy] = useState<Remedy | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    rating: 5,
    effectiveness: 'effective' as 'very_effective' | 'effective' | 'neutral' | 'ineffective' | 'very_ineffective',
    comments: '',
    symptoms: '',
    sideEffects: ''
  });

  useEffect(() => {
    loadRemedy();
  }, []);

  const loadRemedy = async () => {
    try {
      setIsLoading(true);
      // Get remedy ID from URL params (simulated)
      const remedyId = new URLSearchParams(window.location.search).get('remedyId') || 'remedy-1';
      
      if (currentUser) {
        const remedies = await mockApi.getRemediesForPatient(currentUser.id);
        const foundRemedy = remedies.find(r => r.id === remedyId);
        setRemedy(foundRemedy || null);
      }
    } catch (error) {
      console.error('Error loading remedy:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!remedy || !currentUser) return;

    setIsSubmitting(true);
    try {
      const feedbackPayload = {
        remedyId: remedy.id,
        patientId: currentUser.id,
        rating: feedbackData.rating,
        effectiveness: feedbackData.effectiveness,
        comments: feedbackData.comments,
        symptoms: feedbackData.symptoms.split(',').map(s => s.trim()).filter(Boolean),
        sideEffects: feedbackData.sideEffects.split(',').map(s => s.trim()).filter(Boolean)
      };

      await mockApi.submitFeedback(feedbackPayload);
      toast.success("Feedback submitted successfully! Thank you for your input.");
      onNavigate('remedies');
    } catch (error) {
      toast.error("Failed to submit feedback");
      console.error('Error submitting feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFeedbackData = (field: string, value: any) => {
    setFeedbackData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading remedy details...</p>
        </div>
      </div>
    );
  }

  if (!remedy) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Remedy Not Found</h2>
          <p className="text-muted-foreground mb-4">The remedy you're looking for could not be found.</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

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
              Back to Remedies
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">Remedy Feedback</h1>
              <p className="text-primary-foreground/80">Share your experience with this remedy</p>
            </div>
            <Badge variant="secondary" className="bg-white/10 text-white">
              {remedy.status.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Remedy Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              {remedy.title}
            </CardTitle>
            <p className="text-muted-foreground">{remedy.description}</p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">
                {remedy.dosage}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {remedy.frequency}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {remedy.duration}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Feedback Form */}
        <Card>
          <CardHeader>
            <CardTitle>Your Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Rating */}
              <div>
                <label className="text-sm font-medium mb-2 block">Overall Rating</label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => updateFeedbackData('rating', star)}
                      className={`p-1 rounded ${
                        star <= feedbackData.rating
                          ? 'text-yellow-400 hover:text-yellow-500'
                          : 'text-gray-300 hover:text-gray-400'
                      }`}
                    >
                      <Star className="h-6 w-6 fill-current" />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    {feedbackData.rating} out of 5 stars
                  </span>
                </div>
              </div>

              {/* Effectiveness */}
              <div>
                <label className="text-sm font-medium mb-2 block">How effective was this remedy?</label>
                <Select 
                  value={feedbackData.effectiveness} 
                  onValueChange={(value) => updateFeedbackData('effectiveness', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="very_effective">Very Effective</SelectItem>
                    <SelectItem value="effective">Effective</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                    <SelectItem value="ineffective">Ineffective</SelectItem>
                    <SelectItem value="very_ineffective">Very Ineffective</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Comments */}
              <div>
                <label className="text-sm font-medium mb-2 block">Comments</label>
                <Textarea
                  placeholder="Tell us about your experience with this remedy..."
                  value={feedbackData.comments}
                  onChange={(e) => updateFeedbackData('comments', e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              {/* Symptoms */}
              <div>
                <label className="text-sm font-medium mb-2 block">Symptoms (comma-separated)</label>
                <Textarea
                  placeholder="e.g., reduced pain, better sleep, improved digestion"
                  value={feedbackData.symptoms}
                  onChange={(e) => updateFeedbackData('symptoms', e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              {/* Side Effects */}
              <div>
                <label className="text-sm font-medium mb-2 block">Side Effects (comma-separated)</label>
                <Textarea
                  placeholder="e.g., mild nausea, drowsiness, skin irritation"
                  value={feedbackData.sideEffects}
                  onChange={(e) => updateFeedbackData('sideEffects', e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-border">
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
                  disabled={isSubmitting || !feedbackData.comments.trim()}
                  className="bg-primary hover:bg-primary-hover text-primary-foreground"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Submit Feedback
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RemedyFeedback;


