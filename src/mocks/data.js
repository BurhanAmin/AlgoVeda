// Initial mock data for AyuraCare Platform
// This file contains the starting data that populates the mock API

export const mockUsers = [
  {
    id: 'user-1',
    role: 'patient',
    name: 'Aria Patel',
    email: 'aria.patel@example.com',
    createdAt: '2024-01-15T10:00:00Z',
    isActive: true,
    primaryDosha: 'Pitta'
  },
  {
    id: 'user-2',
    role: 'doctor',
    name: 'Dr. Rajesh Sharma',
    email: 'dr.sharma@example.com',
    createdAt: '2024-01-10T08:00:00Z',
    isActive: true,
    licenseNumber: 'AYU-2024-001',
    specialization: 'Ayurvedic Medicine',
    isVerified: true,
    verificationStatus: 'verified'
  },
  {
    id: 'user-3',
    role: 'admin',
    name: 'System Admin',
    email: 'admin@ayuracare.com',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  }
];

export const mockDailyLogs = [
  {
    id: 'log-1',
    patient_id: 'user-1',
    symptoms: 'mild headache, stomach upset',
    mood: 'anxious',
    energy: 5,
    sleep: { hours: 6, quality: 'fair' },
    diet: { meals: ['breakfast', 'dinner'], water: 4 },
    exercise: 'none',
    notes: 'Feeling stressed about work',
    created_at: '2024-03-15T09:00:00Z',
    doctor_notes: 'Good progress on sleep schedule'
  },
  {
    id: 'log-2',
    patient_id: 'user-1',
    symptoms: 'reduced acidity, better digestion',
    mood: 'calm',
    energy: 7,
    sleep: { hours: 7, quality: 'good' },
    diet: { meals: ['breakfast', 'lunch', 'dinner'], water: 6 },
    exercise: 'yoga 30min',
    notes: 'Feeling more balanced today',
    created_at: '2024-03-14T20:30:00Z'
  }
];

export const mockRemedies = [
  {
    id: 'remedy-1',
    patient_id: 'user-1',
    doctor_id: 'user-2',
    title: 'Pitta Pacifying Tea',
    instruction: 'Boil 1 cup water, add 1 tsp coriander seeds, steep for 5 minutes',
    ingredients: ['Coriander seeds', 'Fennel seeds', 'Rose petals'],
    dosage: '1 cup',
    frequency: 'Twice daily',
    duration: '2 weeks',
    status: 'active',
    created_at: '2024-03-10T14:00:00Z',
    consent_given_at: '2024-03-10T15:30:00Z',
    ai_suggested: false
  },
  {
    id: 'remedy-2',
    patient_id: 'user-1',
    doctor_id: 'user-2',
    title: 'Digestive Support Powder',
    instruction: 'Mix 1 tsp powder with warm water, take 30 minutes before meals',
    ingredients: ['Triphala', 'Ginger powder', 'Cumin seeds'],
    dosage: '1 teaspoon',
    frequency: 'Before meals',
    duration: '3 weeks',
    status: 'pending_consent',
    created_at: '2024-03-14T16:00:00Z',
    ai_suggested: true,
    ai_confidence: 0.85
  }
];

export const mockAuditLogs = [
  {
    id: 'audit-1',
    action: 'daily_log_submitted',
    user: 'Aria Patel (Patient)',
    user_id: 'user-1',
    resource_type: 'daily_log',
    resource_id: 'log-1',
    details: { symptoms: 'mild headache, stomach upset' },
    time: '2024-03-15T09:00:00Z'
  },
  {
    id: 'audit-2',
    action: 'remedy_created',
    user: 'Dr. Rajesh Sharma (Doctor)',
    user_id: 'user-2',
    resource_type: 'remedy',
    resource_id: 'remedy-2',
    details: { title: 'Digestive Support Powder', ai_suggested: true },
    time: '2024-03-14T16:00:00Z'
  },
  {
    id: 'audit-3',
    action: 'consent_given',
    user: 'Aria Patel (Patient)',
    user_id: 'user-1',
    resource_type: 'remedy',
    resource_id: 'remedy-1',
    details: { remedy_title: 'Pitta Pacifying Tea' },
    time: '2024-03-10T15:30:00Z'
  }
];

export const mockFeedback = [];

export const mockNotifications = [
  {
    id: 'notif-1',
    userId: 'user-1',
    title: 'Daily Reminder',
    message: 'Time to log your daily health status',
    type: 'info',
    isRead: false,
    createdAt: new Date().toISOString()
  }
];

export const mockAlerts = [
  {
    id: 'alert-1',
    doctorId: 'user-2',
    title: 'Patient Update',
    message: 'New daily log submitted by Aria Patel',
    type: 'info',
    severity: 'low',
    isRead: false,
    createdAt: '2024-03-15T09:00:00Z',
    patientId: 'user-1'
  }
];

export default {
  mockUsers,
  mockDailyLogs,
  mockRemedies,
  mockAuditLogs,
  mockFeedback,
  mockNotifications,
  mockAlerts
};
