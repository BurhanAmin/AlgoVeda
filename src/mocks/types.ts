// Core data types for the Ayurvedic health platform

export type UserType = 'patient' | 'doctor' | 'admin';

export type RemedyStatus = 'draft' | 'pending_consent' | 'active' | 'paused' | 'completed' | 'archived';

export type LogType = 'daily_log' | 'symptom' | 'medication' | 'diet' | 'exercise' | 'sleep' | 'mood';

export type AuditAction = 
  | 'user_login' 
  | 'user_logout' 
  | 'remedy_created' 
  | 'remedy_updated' 
  | 'remedy_status_changed' 
  | 'consent_given' 
  | 'consent_withdrawn' 
  | 'feedback_submitted' 
  | 'daily_log_submitted' 
  | 'patient_assigned' 
  | 'alert_triggered';

export interface User {
  id: string;
  email: string;
  name: string;
  userType: UserType;
  createdAt: string;
  lastLogin?: string;
  isActive: boolean;
  // Doctor specific
  licenseNumber?: string;
  specialization?: string;
  isVerified?: boolean;
  verificationStatus?: 'pending' | 'uploaded' | 'verified' | 'rejected';
  verificationDocument?: string;
  // Patient specific
  dateOfBirth?: string;
  gender?: string;
  primaryDosha?: string;
}

export interface DailyLog {
  id: string;
  patientId: string;
  date: string;
  logType: LogType;
  data: Record<string, any>;
  submittedAt: string;
  doctorNotes?: string;
}

export interface Remedy {
  id: string;
  patientId: string;
  doctorId: string;
  title: string;
  description: string;
  instructions: string[];
  ingredients: string[];
  dosage: string;
  frequency: string;
  duration: string;
  status: RemedyStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
  consentGivenAt?: string;
  consentWithdrawnAt?: string;
  completedAt?: string;
  archivedAt?: string;
  aiSuggested: boolean;
  aiConfidence?: number;
  contraindications?: string[];
  sideEffects?: string[];
}

export interface RemedyFeedback {
  id: string;
  remedyId: string;
  patientId: string;
  rating: number; // 1-5
  comments: string;
  symptoms: string[];
  effectiveness: 'very_effective' | 'effective' | 'neutral' | 'ineffective' | 'very_ineffective';
  sideEffects: string[];
  submittedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userType: UserType;
  action: AuditAction;
  resourceType: string;
  resourceId: string;
  details: Record<string, any>;
  timestamp: string;
  ipAddress?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'reminder' | 'alert' | 'consent_required' | 'feedback_received' | 'remedy_updated';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Alert {
  id: string;
  patientId: string;
  doctorId: string;
  type: 'contraindication' | 'side_effect' | 'overdue_log' | 'consent_expired';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  isResolved: boolean;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

