import { useState } from "react";
import Splash from "@/components/Splash";
import LoginForm from "@/components/LoginForm";
import DoctorDashboard from "@/components/DoctorDashboard";
import PatientDashboard from "@/components/PatientDashboard";
import PatientProfile from "@/components/PatientProfile";
import DoshaAssessment from "@/components/DoshaAssessment";
import DoshaResults from "@/components/DoshaResults";
import DailyLogForm from "@/components/DailyLogForm";
import RemedyCards from "@/components/RemedyCards";
import RemedyConsent from "@/components/RemedyConsent";
import RemedyFeedback from "@/components/RemedyFeedback";
import DoctorRemedyCreator from "@/components/DoctorRemedyCreator";
import DoctorPatientLogs from "@/components/DoctorPatientLogs";
import DoctorAlerts from "@/components/DoctorAlerts";
import AdminDashboard from "@/components/AdminDashboard";
import AdminAuditLogs from "@/components/AdminAuditLogs";
import AdminUserManagement from "@/components/AdminUserManagement";
import AppointmentScheduling from "@/components/AppointmentScheduling";
import ExerciseForm from "@/components/ExerciseForm";
import ProgressTracker from "@/components/ProgressTracker";

type UserType = 'doctor' | 'patient' | 'admin' | null;
type Screen = 'splash' | 'login' | 'doctor-dashboard' | 'patient-dashboard' | 'patient-profile' | 'diet-plan-creator' | 'reports' | 'tracker' | 'chat' | 'dosha-assessment' | 'dosha-results' | 'daily-log' | 'remedies' | 'remedy-consent' | 'remedy-feedback' | 'doctor-remedy-creator' | 'doctor-patient-logs' | 'doctor-alerts' | 'admin-dashboard' | 'admin-audit-logs' | 'admin-user-management' | 'appointment-scheduling' | 'exercise-form' | 'progress-tracker';

const Index = () => {
  const [userType, setUserType] = useState<UserType>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [assessmentResults, setAssessmentResults] = useState<Record<string, string>>({});

  const handleUserTypeSelect = (type: UserType) => {
    setUserType(type);
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    if (userType === 'doctor') {
      setCurrentScreen('doctor-dashboard');
    } else if (userType === 'admin') {
      setCurrentScreen('admin-dashboard');
    } else {
      setCurrentScreen('patient-dashboard');
    }
  };

  const handleNavigation = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const handleBack = () => {
    if (currentScreen === 'login') {
      setCurrentScreen('splash');
      setUserType(null);
    } else if (currentScreen === 'patient-profile') {
      setCurrentScreen('doctor-dashboard');
      } else {
        // Handle other back navigations
        if (userType === 'doctor') {
          setCurrentScreen('doctor-dashboard');
        } else if (userType === 'admin') {
          setCurrentScreen('admin-dashboard');
        } else {
          setCurrentScreen('patient-dashboard');
        }
      }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <Splash onUserTypeSelect={handleUserTypeSelect} />;
      case 'login':
        return (
          <LoginForm 
            userType={userType!} 
            onBack={handleBack} 
            onLogin={handleLogin}
            onPatientSignup={() => setCurrentScreen('dosha-assessment')}
          />
        );
      case 'doctor-dashboard':
        return <DoctorDashboard onNavigate={handleNavigation} />;
      case 'patient-dashboard':
        return <PatientDashboard onNavigate={handleNavigation} />;
      case 'patient-profile':
        return <PatientProfile onBack={handleBack} onNavigate={handleNavigation} />;
      case 'dosha-assessment':
        return <DoshaAssessment 
          onBack={handleBack} 
          onComplete={(results) => {
            setAssessmentResults(results);
            setCurrentScreen('dosha-results');
          }} 
        />;
      case 'dosha-results':
        return <DoshaResults 
          onContinue={() => {
            if (userType === 'doctor') {
              setCurrentScreen('doctor-dashboard');
            } else {
              setCurrentScreen('patient-dashboard');
            }
          }}
          assessmentResults={assessmentResults}
        />;
      case 'daily-log':
        return <DailyLogForm onBack={handleBack} onNavigate={handleNavigation} />;
      case 'remedies':
        return <RemedyCards onBack={handleBack} onNavigate={handleNavigation} />;
      case 'remedy-consent':
        return <RemedyConsent onBack={handleBack} onNavigate={handleNavigation} />;
      case 'remedy-feedback':
        return <RemedyFeedback onBack={handleBack} onNavigate={handleNavigation} />;
      case 'doctor-remedy-creator':
        return <DoctorRemedyCreator onBack={handleBack} onNavigate={handleNavigation} />;
      case 'doctor-patient-logs':
        return <DoctorPatientLogs onBack={handleBack} onNavigate={handleNavigation} />;
      case 'doctor-alerts':
        return <DoctorAlerts onBack={handleBack} onNavigate={handleNavigation} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigation} />;
      case 'admin-audit-logs':
        return <AdminAuditLogs onBack={handleBack} onNavigate={handleNavigation} />;
      case 'admin-user-management':
        return <AdminUserManagement onBack={handleBack} onNavigate={handleNavigation} />;
      case 'appointment-scheduling':
        return <AppointmentScheduling onBack={handleBack} onNavigate={handleNavigation} />;
      case 'exercise-form':
        return <ExerciseForm onBack={handleBack} />;
      case 'progress-tracker':
        return <ProgressTracker onBack={handleBack} />;
      default:
        return (
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {currentScreen.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </h2>
              <p className="text-muted-foreground mb-6">This screen is coming soon!</p>
              <button 
                onClick={handleBack}
                className="text-primary hover:underline"
              >
                ← Go Back
              </button>
            </div>
          </div>
        );
    }
  };

  return renderScreen();
};

export default Index;
