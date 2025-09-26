import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Plus, Save, Bot } from "lucide-react";
import { createRemedy } from "@/services/mockApi";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";

interface DoctorRemedyCreatorProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const DoctorRemedyCreator = ({ onBack, onNavigate }: DoctorRemedyCreatorProps) => {
  const { currentUser } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructions: [''],
    ingredients: [''],
    dosage: '',
    frequency: '',
    duration: '',
    aiSuggested: false,
    contraindications: [''],
    sideEffects: ['']
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setIsSubmitting(true);
    try {
      const remedyData = {
        patient_id: 'user-1', // In real app, this would be selected
        doctor_id: currentUser.id,
        title: formData.title,
        description: formData.description,
        instruction: formData.instructions.filter(Boolean).join('. '),
        ingredients: formData.ingredients.filter(Boolean),
        dosage: formData.dosage,
        frequency: formData.frequency,
        duration: formData.duration,
        ai_suggested: formData.aiSuggested,
        contraindications: formData.contraindications.filter(Boolean),
        side_effects: formData.sideEffects.filter(Boolean)
      };

      const response = await createRemedy(remedyData);
      if (response.success) {
        toast.success("Remedy created successfully! Patient will be notified for consent.");
        onNavigate('doctor-dashboard');
      } else {
        toast.error("Failed to create remedy");
      }
    } catch (error) {
      toast.error("Failed to create remedy");
      console.error('Error creating remedy:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAiSuggestion = async () => {
    setIsAiSuggesting(true);
    try {
      // Simulate AI suggestion
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setFormData(prev => ({
        ...prev,
        title: 'Digestive Support Powder',
        description: 'Ayurvedic powder to improve digestion and reduce acidity',
        instructions: [
          'Mix 1 tsp powder with warm water',
          'Take 30 minutes before meals',
          'Avoid cold drinks after taking'
        ],
        ingredients: ['Triphala', 'Ginger powder', 'Cumin seeds'],
        dosage: '1 teaspoon',
        frequency: 'Before meals',
        duration: '3 weeks',
        aiSuggested: true,
        contraindications: ['Pregnancy', 'High blood pressure'],
        sideEffects: ['Mild nausea', 'Increased bowel movements']
      }));
      
      toast.success("AI suggestion generated!");
    } catch (error) {
      toast.error("Failed to generate AI suggestion");
    } finally {
      setIsAiSuggesting(false);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addArrayItem = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field as keyof typeof prev] as string[], '']
    }));
  };

  const updateArrayItem = (field: string, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).map((item, i) => 
        i === index ? value : item
      )
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).filter((_, i) => i !== index)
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
              <h1 className="text-2xl font-bold">Create Remedy</h1>
              <p className="text-primary-foreground/80">Prescribe personalized Ayurvedic treatment</p>
            </div>
            <Button
              onClick={handleAiSuggestion}
              disabled={isAiSuggesting}
              variant="secondary"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
            >
              {isAiSuggesting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Bot className="h-4 w-4 mr-2" />
                  AI Suggest
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Remedy Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => updateFormData('title', e.target.value)}
                  placeholder="e.g., Pitta Pacifying Tea"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  placeholder="Describe the remedy and its purpose..."
                  className="min-h-[80px]"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Dosage Information */}
          <Card>
            <CardHeader>
              <CardTitle>Dosage & Administration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input
                    id="dosage"
                    value={formData.dosage}
                    onChange={(e) => updateFormData('dosage', e.target.value)}
                    placeholder="e.g., 1 teaspoon"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select 
                    value={formData.frequency} 
                    onValueChange={(value) => updateFormData('frequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Once daily">Once daily</SelectItem>
                      <SelectItem value="Twice daily">Twice daily</SelectItem>
                      <SelectItem value="Before meals">Before meals</SelectItem>
                      <SelectItem value="After meals">After meals</SelectItem>
                      <SelectItem value="As needed">As needed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => updateFormData('duration', e.target.value)}
                    placeholder="e.g., 2 weeks"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ingredients */}
          <Card>
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={ingredient}
                    onChange={(e) => updateArrayItem('ingredients', index, e.target.value)}
                    placeholder={`Ingredient ${index + 1}`}
                    required
                  />
                  {formData.ingredients.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('ingredients', index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayItem('ingredients')}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Ingredient
              </Button>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.instructions.map((instruction, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={instruction}
                    onChange={(e) => updateArrayItem('instructions', index, e.target.value)}
                    placeholder={`Step ${index + 1}`}
                    required
                  />
                  {formData.instructions.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('instructions', index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayItem('instructions')}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Instruction
              </Button>
            </CardContent>
          </Card>

          {/* Contraindications */}
          <Card>
            <CardHeader>
              <CardTitle>Contraindications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.contraindications.map((contraindication, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={contraindication}
                    onChange={(e) => updateArrayItem('contraindications', index, e.target.value)}
                    placeholder={`Contraindication ${index + 1}`}
                  />
                  {formData.contraindications.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('contraindications', index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayItem('contraindications')}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Contraindication
              </Button>
            </CardContent>
          </Card>

          {/* Side Effects */}
          <Card>
            <CardHeader>
              <CardTitle>Possible Side Effects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.sideEffects.map((sideEffect, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={sideEffect}
                    onChange={(e) => updateArrayItem('sideEffects', index, e.target.value)}
                    placeholder={`Side effect ${index + 1}`}
                  />
                  {formData.sideEffects.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('sideEffects', index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayItem('sideEffects')}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Side Effect
              </Button>
            </CardContent>
          </Card>

          {/* AI Suggestion Checkbox */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="ai-suggested"
                  checked={formData.aiSuggested}
                  onCheckedChange={(checked) => updateFormData('aiSuggested', checked)}
                />
                <Label htmlFor="ai-suggested">
                  This remedy was AI-suggested and requires doctor review
                </Label>
              </div>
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
              disabled={isSubmitting || !formData.title || !formData.description}
              className="bg-primary hover:bg-primary-hover text-primary-foreground"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Create Remedy
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorRemedyCreator;


