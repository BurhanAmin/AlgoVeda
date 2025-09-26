import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, CheckCircle, AlertCircle, Pause, Archive, MessageSquare } from "lucide-react";
import { mockApi } from "@/mocks/services";
import { useApp } from "@/contexts/AppContext";
import { Remedy, RemedyStatus } from "@/mocks/types";

interface RemedyCardsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const RemedyCards = ({ onBack, onNavigate }: RemedyCardsProps) => {
  const { currentUser } = useApp();
  const [remedies, setRemedies] = useState<Remedy[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadRemedies();
  }, []);

  const loadRemedies = async () => {
    if (!currentUser) return;
    
    try {
      setIsLoading(true);
      const patientRemedies = await mockApi.getRemediesForPatient(currentUser.id);
      setRemedies(patientRemedies);
    } catch (error) {
      console.error('Error loading remedies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: RemedyStatus) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending_consent':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'paused':
        return <Pause className="h-4 w-4 text-orange-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'archived':
        return <Archive className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: RemedyStatus) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending_consent':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'paused':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'archived':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleRemedyAction = (remedy: Remedy, action: string) => {
    switch (action) {
      case 'consent':
        onNavigate(`remedy-consent?remedyId=${remedy.id}`);
        break;
      case 'feedback':
        onNavigate(`remedy-feedback?remedyId=${remedy.id}`);
        break;
      case 'view':
        // Could navigate to detailed view
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading remedies...</p>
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
              Back to Dashboard
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">My Remedies</h1>
              <p className="text-primary-foreground/80">Your personalized Ayurvedic treatments</p>
            </div>
            <Badge variant="secondary" className="bg-white/10 text-white">
              {remedies.length} remedies
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {remedies.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-muted-foreground mb-4">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No remedies yet</h3>
                <p>Your doctor will prescribe remedies based on your health logs and dosha assessment.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {remedies.map((remedy) => (
              <Card key={remedy.id} className="shadow-sm border-0 bg-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 mb-2">
                        {getStatusIcon(remedy.status)}
                        {remedy.title}
                        {remedy.aiSuggested && (
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                            AI Suggested
                          </Badge>
                        )}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        {remedy.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className={getStatusColor(remedy.status)}>
                          {remedy.status.replace('_', ' ').toUpperCase()}
                        </Badge>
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
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Ingredients */}
                    <div>
                      <h4 className="font-medium text-sm mb-2">Ingredients:</h4>
                      <div className="flex flex-wrap gap-1">
                        {remedy.ingredients.map((ingredient, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Instructions */}
                    <div>
                      <h4 className="font-medium text-sm mb-2">Instructions:</h4>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                        {remedy.instructions.map((instruction, index) => (
                          <li key={index}>{instruction}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                      {remedy.status === 'pending_consent' && (
                        <Button
                          onClick={() => handleRemedyAction(remedy, 'consent')}
                          className="bg-primary hover:bg-primary-hover text-primary-foreground"
                          size="sm"
                        >
                          Review & Give Consent
                        </Button>
                      )}
                      
                      {remedy.status === 'active' && (
                        <Button
                          onClick={() => handleRemedyAction(remedy, 'feedback')}
                          variant="outline"
                          size="sm"
                        >
                          Submit Feedback
                        </Button>
                      )}
                      
                      <Button
                        onClick={() => handleRemedyAction(remedy, 'view')}
                        variant="ghost"
                        size="sm"
                      >
                        View Details
                      </Button>
                    </div>

                    {/* Timestamps */}
                    <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                      <div className="flex justify-between">
                        <span>Created: {new Date(remedy.createdAt).toLocaleDateString()}</span>
                        {remedy.consentGivenAt && (
                          <span>Consent given: {new Date(remedy.consentGivenAt).toLocaleDateString()}</span>
                        )}
                        {remedy.completedAt && (
                          <span>Completed: {new Date(remedy.completedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RemedyCards;


