import { 
  User, 
  DailyLog, 
  Remedy, 
  RemedyFeedback, 
  AuditLog, 
  Notification, 
  Alert,
  UserType,
  RemedyStatus,
  AuditAction
} from './types';
import { 
  mockUsers, 
  mockDailyLogs, 
  mockRemedies, 
  mockFeedback, 
  mockAuditLogs, 
  mockNotifications, 
  mockAlerts 
} from './data';

// Helper function to simulate API latency
const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to log audit events
const logAudit = (action: AuditAction, userId: string, resourceType: string, resourceId: string, details: any = {}) => {
  const user = mockUsers.find(u => u.id === userId);
  const auditEntry: AuditLog = {
    id: `audit-${Date.now()}`,
    action,
    user: `${user?.name || 'Unknown'} (${user?.userType || 'Unknown'})`,
    userId,
    resourceType,
    resourceId,
    details,
    time: new Date().toISOString()
  };
  mockAuditLogs.unshift(auditEntry);
  return auditEntry;
};

export const mockApi = {
  // User functions
  getCurrentUser: async (): Promise<User | null> => {
    await delay(800);
    return mockUsers[0] || null;
  },

  // Daily log functions
  submitDailyLog: async (userId: string, logData: any): Promise<void> => {
    await delay(1200);
    const newLog: DailyLog = {
      id: `log-${Date.now()}`,
      patientId: userId,
      date: new Date().toISOString().split('T')[0],
      logType: 'daily_log',
      data: logData,
      submittedAt: new Date().toISOString()
    };
    mockDailyLogs.unshift(newLog);
    logAudit('daily_log_submitted', userId, 'daily_log', newLog.id, { symptoms: logData.symptoms });
  },

  getDailyLogsForPatient: async (patientId: string): Promise<DailyLog[]> => {
    await delay(800);
    return mockDailyLogs.filter(log => log.patientId === patientId);
  },

  getDailyLogsForDoctor: async (doctorId: string): Promise<DailyLog[]> => {
    await delay(800);
    return mockDailyLogs; // Simplified - in real app would filter by assigned patients
  },

  // Remedy functions
  createRemedy: async (remedyData: any): Promise<void> => {
    await delay(1500);
    const newRemedy: Remedy = {
      id: `remedy-${Date.now()}`,
      patientId: remedyData.patientId,
      doctorId: remedyData.doctorId,
      title: remedyData.title,
      description: remedyData.description,
      instructions: remedyData.instructions,
      ingredients: remedyData.ingredients,
      dosage: remedyData.dosage,
      frequency: remedyData.frequency,
      duration: remedyData.duration,
      status: remedyData.status,
      aiSuggested: remedyData.aiSuggested || false,
      contraindications: remedyData.contraindications,
      sideEffects: remedyData.sideEffects,
      createdAt: new Date().toISOString()
    };
    mockRemedies.unshift(newRemedy);
    logAudit('remedy_created', remedyData.doctorId, 'remedy', newRemedy.id, { title: remedyData.title });
  },

  getRemediesForPatient: async (patientId: string): Promise<Remedy[]> => {
    await delay(800);
    return mockRemedies.filter(remedy => remedy.patientId === patientId);
  },

  giveConsent: async (remedyId: string, patientId: string): Promise<void> => {
    await delay(1000);
    const remedy = mockRemedies.find(r => r.id === remedyId);
    if (remedy) {
      remedy.status = 'active';
      remedy.consentGivenAt = new Date().toISOString();
      logAudit('consent_given', patientId, 'remedy', remedyId, { remedyTitle: remedy.title });
    }
  },

  submitFeedback: async (feedbackData: any): Promise<void> => {
    await delay(1200);
    const newFeedback: RemedyFeedback = {
      id: `feedback-${Date.now()}`,
      remedyId: feedbackData.remedyId,
      patientId: feedbackData.patientId,
      rating: feedbackData.rating,
      effectiveness: feedbackData.effectiveness,
      comments: feedbackData.comments,
      symptoms: feedbackData.symptoms,
      sideEffects: feedbackData.sideEffects,
      createdAt: new Date().toISOString()
    };
    mockFeedback.unshift(newFeedback);
    logAudit('feedback_submitted', feedbackData.patientId, 'remedy_feedback', feedbackData.remedyId, { rating: feedbackData.rating });
  },

  // Audit functions
  getAuditLogs: async (limit: number = 50): Promise<AuditLog[]> => {
    await delay(600);
    return mockAuditLogs.slice(0, limit);
  },

  // Notification functions
  getNotifications: async (userId: string): Promise<Notification[]> => {
    await delay(600);
    return mockNotifications.filter(n => n.userId === userId);
  },

  markNotificationAsRead: async (notificationId: string): Promise<void> => {
    await delay(400);
    const notification = mockNotifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
    }
  },

  // Alert functions
  getAlertsForDoctor: async (doctorId: string): Promise<Alert[]> => {
    await delay(600);
    return mockAlerts.filter(a => a.doctorId === doctorId);
  },

  resolveAlert: async (alertId: string, doctorId: string): Promise<void> => {
    await delay(800);
    const alertIndex = mockAlerts.findIndex(a => a.id === alertId);
    if (alertIndex !== -1) {
      mockAlerts.splice(alertIndex, 1);
      logAudit('alert_resolved', doctorId, 'alert', alertId);
    }
  },

  // User management functions
  getAllUsers: async (): Promise<User[]> => {
    await delay(800);
    return mockUsers;
  },

  updateUserStatus: async (userId: string, isActive: boolean): Promise<void> => {
    await delay(1000);
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      user.isActive = isActive;
      logAudit('user_status_updated', 'admin', 'user', userId, { newStatus: isActive ? 'active' : 'inactive' });
    }
  }
};
