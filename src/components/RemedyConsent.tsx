import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { mockApi } from "@/mocks/services";
import { useApp } from "@/contexts/AppContext";
import { Remedy } from "@/mocks/types";
import { toast } from "sonner";

interface RemedyConsentProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const RemedyConsent = ({ onBack, onNavigate }: RemedyConsentProps) => {
  const { currentUser } = useApp();
  const [remedy, setRemedy] = useState<Remedy | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [understoodRisks, setUnderstoodRisks] = useState(false);
  const [understoodInstructions, setUnderstoodInstructions] = useState(false);

  useEffect(() => {
    loadRemedy();
  }, []);

  const loadRemedy = async () => {
    try {
      setIsLoading(true);
      // Get remedy ID from URL params (simulated)
      const remedyId = new URLSearchParams(window.location.search).get('remedyId') || 'remedy-2';
      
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

  const handleConsentSubmit = async () => {
    if (!remedy || !currentUser) return;

    if (!consentGiven || !understoodRisks || !understoodInstructions) {
      toast.error("Please complete all consent requirements");
      return;
    }

    setIsSubmitting(true);
    try {
      await mockApi.giveConsent(remedy.id, currentUser.id);
      toast.success("Consent given successfully! Your remedy is now active.");
      onNavigate('remedies');
    } catch (error) {
      toast.error("Failed to give consent");
      console.error('Error giving consent:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWithdrawConsent = async () => {
    if (!remedy || !currentUser) return;

    setIsSubmitting(true);
    try {
      await mockApi.withdrawConsent(remedy.id, currentUser.id);
      toast.success("Consent withdrawn. Remedy is now paused.");
      onNavigate('remedies');
    } catch (error) {
      toast.error("Failed to withdraw consent");
      console.error('Error withdrawing consent:', error);
    } finally {
      setIsSubmitting(false);
    }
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
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-bold">Remedy Consent</h1>
              <p className="text-primary-foreground/80">Review and consent to your prescribed remedy</p>
            </div>
            <Badge variant="secondary" className="bg-white/10 text-white">
              {remedy.status.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Remedy Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              {remedy.title}
              {remedy.aiSuggested && (
                <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                  AI Suggested (Confidence: {Math.round((remedy.aiConfidence || 0) * 100)}%)
                </Badge>
              )}
            </CardTitle>
            <p className="text-muted-foreground">{remedy.description}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Dosage Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <h4 className="font-medium text-sm mb-1">Dosage</h4>
                <p className="text-sm text-muted-foreground">{remedy.dosage}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <h4 className="font-medium text-sm mb-1">Frequency</h4>
                <p className="text-sm text-muted-foreground">{remedy.frequency}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <h4 className="font-medium text-sm mb-1">Duration</h4>
                <p className="text-sm text-muted-foreground">{remedy.duration}</p>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <h4 className="font-medium mb-2">Ingredients:</h4>
              <div className="flex flex-wrap gap-2">
                {remedy.ingredients.map((ingredient, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h4 className="font-medium mb-2">Instructions:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                {remedy.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </CardContent>
        </Card>

        {/* Contraindications & Side Effects */}
        {(remedy.contraindications?.length || remedy.sideEffects?.length) && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                {remedy.contraindications?.length && (
                  <div>
                    <strong>Contraindications:</strong>
                    <ul className="list-disc list-inside ml-2">
                      {remedy.contraindications.map((contraindication, index) => (
                        <li key={index}>{contraindication}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {remedy.sideEffects?.length && (
                  <div>
                    <strong>Possible Side Effects:</strong>
                    <ul className="list-disc list-inside ml-2">
                      {remedy.sideEffects.map((sideEffect, index) => (
                        <li key={index}>{sideEffect}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Consent Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Consent Form
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="consent"
                  checked={consentGiven}
                  onCheckedChange={(checked) => setConsentGiven(checked as boolean)}
                />
                <div className="space-y-1">
                  <label htmlFor="consent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I give my consent to use this remedy
                  </label>
                  <p className="text-xs text-muted-foreground">
                    By checking this box, I acknowledge that I have read and understood the remedy details and agree to follow the prescribed treatment.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="risks"
                  checked={understoodRisks}
                  onCheckedChange={(checked) => setUnderstoodRisks(checked as boolean)}
                />
                <div className="space-y-1">
                  <label htmlFor="risks" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I understand the potential risks and side effects
                  </label>
                  <p className="text-xs text-muted-foreground">
                    I have been informed about possible contraindications and side effects and understand the risks involved.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="instructions"
                  checked={understoodInstructions}
                  onCheckedChange={(checked) => setUnderstoodInstructions(checked as boolean)}
                />
                <div className="space-y-1">
                  <label htmlFor="instructions" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I understand the instructions and will follow them properly
                  </label>
                  <p className="text-xs text-muted-foreground">
                    I will follow the dosage, frequency, and duration as prescribed and contact my doctor if I have any concerns.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={onBack}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleConsentSubmit}
                disabled={isSubmitting || !consentGiven || !understoodRisks || !understoodInstructions}
                className="bg-primary hover:bg-primary-hover text-primary-foreground"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Give Consent
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RemedyConsent;


