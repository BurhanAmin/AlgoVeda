import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mail, Lock, User, Phone, Upload, FileText, CheckCircle } from "lucide-react";
import { uploadVerificationDocument } from "@/services/mockApi";

interface LoginFormProps {
  userType: 'doctor' | 'patient';
  onBack: () => void;
  onLogin: () => void;
  onPatientSignup?: () => void;
}

const LoginForm = ({ userType, onBack, onLogin, onPatientSignup }: LoginFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [verificationFile, setVerificationFile] = useState<File | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'uploaded' | 'verified'>('pending');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVerificationFile(file);
      setVerificationStatus('uploaded');
      
      try {
        // Simulate doctor ID (in real app, this would be the logged-in doctor's ID)
        const doctorId = 'temp-doctor-id';
        const fileData = {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type
        };
        
        const response = await uploadVerificationDocument(doctorId, fileData);
        if (response.success) {
          setVerificationStatus('verified');
        } else {
          setVerificationStatus('pending');
        }
      } catch (error) {
        console.error('Error uploading verification document:', error);
        setVerificationStatus('pending');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Check if doctor signup requires verification
    if (userType === 'doctor' && activeTab === 'signup' && verificationStatus !== 'verified') {
      setIsLoading(false);
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // For patient signup, navigate to dosha assessment
      if (userType === 'patient' && activeTab === 'signup' && onPatientSignup) {
        onPatientSignup();
      } else {
        onLogin();
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-0 bg-card">
        <div className="p-6">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-4 text-muted-foreground hover:text-foreground wellness-transition"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Welcome {userType === 'doctor' ? 'Doctor' : 'Patient'}
            </h2>
            <p className="text-muted-foreground mt-2">
              Sign in to your AyuraCare account
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-secondary">
              <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Login
              </TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Sign Up
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4 mt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Enter your email"
                      className="pl-10 h-12 border-border focus:ring-primary"
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="Enter your password"
                      className="pl-10 h-12 border-border focus:ring-primary"
                      required 
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-medium wellness-transition"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Login'}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup" className="space-y-4 mt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullname">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="fullname" 
                      type="text" 
                      placeholder="Enter your full name"
                      className="pl-10 h-12 border-border focus:ring-primary"
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="signup-email" 
                      type="email" 
                      placeholder="Enter your email"
                      className="pl-10 h-12 border-border focus:ring-primary"
                      required 
                    />
                  </div>
                </div>
                
                {userType === 'doctor' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="license">License Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input 
                          id="license" 
                          type="text" 
                          placeholder="Medical license number"
                          className="pl-10 h-12 border-border focus:ring-primary"
                          required 
                        />
                      </div>
                    </div>
                    
                    {/* Doctor Verification Section */}
                    <div className="space-y-3 p-4 bg-secondary/30 rounded-lg border border-border">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-primary" />
                        <Label className="text-sm font-medium">Medical License Verification</Label>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Upload your medical license, degree certificate, or professional ID for verification
                      </p>
                      
                      <div className="space-y-2">
                        <input
                          type="file"
                          id="verification-file"
                          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <label htmlFor="verification-file">
                          <div className={`w-full p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                            verificationStatus === 'verified' 
                              ? 'border-green-300 bg-green-50' 
                              : verificationStatus === 'uploaded'
                              ? 'border-blue-300 bg-blue-50'
                              : 'border-border hover:border-primary hover:bg-primary/5'
                          }`}>
                            <div className="flex flex-col items-center space-y-2">
                              {verificationStatus === 'verified' ? (
                                <CheckCircle className="h-8 w-8 text-green-500" />
                              ) : (
                                <Upload className="h-8 w-8 text-muted-foreground" />
                              )}
                              <div className="text-center">
                                {verificationStatus === 'verified' && (
                                  <p className="text-sm font-medium text-green-700 mb-1">Verified ✓</p>
                                )}
                                {verificationStatus === 'uploaded' && (
                                  <p className="text-sm font-medium text-blue-700 mb-1">Verifying...</p>
                                )}
                                <p className="text-sm text-muted-foreground">
                                  {verificationFile ? verificationFile.name : 'Click to upload document'}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  PDF, JPG, PNG, DOC (Max 10MB)
                                </p>
                              </div>
                            </div>
                          </div>
                        </label>
                      </div>
                      
                      {verificationStatus === 'pending' && (
                        <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded">
                          ⚠️ Document verification is required to complete doctor registration
                        </p>
                      )}
                      
                      {verificationStatus === 'uploaded' && (
                        <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                          🔄 Your document is being verified. Please wait...
                        </p>
                      )}
                      
                      {verificationStatus === 'verified' && (
                        <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                          ✅ Document verified successfully! You can now complete registration.
                        </p>
                      )}
                    </div>
                  </>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="signup-password" 
                      type="password" 
                      placeholder="Create a password"
                      className="pl-10 h-12 border-border focus:ring-primary"
                      required 
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-primary hover:bg-primary-hover text-primary-foreground font-medium wellness-transition"
                  disabled={isLoading || (userType === 'doctor' && verificationStatus !== 'verified')}
                >
                  {isLoading ? 'Creating account...' : 
                   userType === 'doctor' && verificationStatus !== 'verified' ? 'Verification Required' : 
                   'Sign Up'}
                </Button>
                
                {userType === 'doctor' && verificationStatus !== 'verified' && (
                  <p className="text-xs text-amber-600 text-center mt-2">
                    Please upload and verify your medical license to continue
                  </p>
                )}
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </Card>
    </div>
  );
};

export default LoginForm;