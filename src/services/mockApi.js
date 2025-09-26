let users = [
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

let dailyLogs = [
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

let remedies = [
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

let appointments = [
  {
    id: 'appointment-1',
    patient_id: 'user-1',
    doctor_id: 'user-2',
    consultation_type: 'Initial Consultation',
    date: '2024-03-20',
    time: '10:30',
    duration: 45,
    status: 'scheduled',
    notes: 'First consultation for digestive issues',
    created_at: '2024-03-15T10:00:00Z',
    updated_at: '2024-03-15T10:00:00Z'
  },
  {
    id: 'appointment-2',
    patient_id: 'user-1',
    doctor_id: 'user-2',
    consultation_type: 'Follow-up',
    date: '2024-03-25',
    time: '14:00',
    duration: 45,
    status: 'scheduled',
    notes: 'Follow-up on remedy effectiveness',
    created_at: '2024-03-16T09:00:00Z',
    updated_at: '2024-03-16T09:00:00Z'
  }
];

let auditLogs = [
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
  },
  {
    id: 'audit-4',
    action: 'appointment_scheduled',
    user: 'Aria Patel (Patient)',
    user_id: 'user-1',
    resource_type: 'appointment',
    resource_id: 'appointment-1',
    details: { consultation_type: 'Initial Consultation', date: '2024-03-20', time: '10:30' },
    time: '2024-03-15T10:00:00Z'
  }
];

let exercises = [
  {
    id: 'ex-1',
    userId: 'user-1',
    exercise: 'Running',
    category: 'Cardio',
    duration: 30,
    caloriesBurned: 300,
    date: '2024-03-15T07:00:00Z'
  },
  {
    id: 'ex-2',
    userId: 'user-1',
    exercise: 'Yoga',
    category: 'Flexibility & Recovery',
    duration: 45,
    caloriesBurned: 150,
    date: '2024-03-15T18:00:00Z'
  }
];

let userGoals = {
  'user-1': {
    moveGoal: 30,
    calorieGoal: 500
  }
};

// Helper function to simulate API latency
const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to log audit events
const logAudit = (action, userId, resourceType, resourceId, details = {}) => {
  const user = users.find(u => u.id === userId);
  const auditEntry = {
    id: `audit-${Date.now()}`,
    action,
    user: `${user?.name} (${user?.role})`,
    user_id: userId,
    resource_type: resourceType,
    resource_id: resourceId,
    details,
    time: new Date().toISOString()
  };
  auditLogs.unshift(auditEntry);
  return auditEntry;
};

// API Functions

export const signup = async (userData) => {
  await delay(1500);
  
  const newUser = {
    id: `user-${Date.now()}`,
    ...userData,
    createdAt: new Date().toISOString(),
    isActive: true
  };
  
  users.push(newUser);
  
  // Log signup event
  logAudit('user_signup', newUser.id, 'user', newUser.id, {
    role: newUser.role,
    email: newUser.email
  });
  
  return {
    success: true,
    user: newUser,
    message: 'Account created successfully'
  };
};

export const createDailyLog = async (logData) => {
  await delay(1200);
  
  const newLog = {
    id: `log-${Date.now()}`,
    ...logData,
    created_at: new Date().toISOString()
  };
  
  dailyLogs.unshift(newLog);
  
  // Log daily log submission
  logAudit('daily_log_submitted', logData.patient_id, 'daily_log', newLog.id, {
    symptoms: logData.symptoms,
    mood: logData.mood
  });
  
  return {
    success: true,
    log: newLog,
    message: 'Daily log submitted successfully'
  };
};

export const getDailyLogs = async (patientId) => {
  await delay(800);
  
  const patientLogs = dailyLogs.filter(log => log.patient_id === patientId);
  
  return {
    success: true,
    logs: patientLogs,
    count: patientLogs.length
  };
};

export const getDailyLogsForDoctor = async (doctorId) => {
  await delay(800);
  
  // Get all patients assigned to this doctor (simplified - in real app would have patient assignments)
  const doctorPatients = users.filter(u => u.role === 'patient');
  const patientIds = doctorPatients.map(p => p.id);
  const allLogs = dailyLogs.filter(log => patientIds.includes(log.patient_id));
  
  return {
    success: true,
    logs: allLogs,
    count: allLogs.length
  };
};

export const createRemedy = async (remedyData) => {
  await delay(1500);
  
  const newRemedy = {
    id: `remedy-${Date.now()}`,
    ...remedyData,
    status: 'draft',
    created_at: new Date().toISOString()
  };
  
  remedies.unshift(newRemedy);
  
  // Log remedy creation
  logAudit('remedy_created', remedyData.doctor_id, 'remedy', newRemedy.id, {
    title: remedyData.title,
    ai_suggested: remedyData.ai_suggested || false
  });
  
  return {
    success: true,
    remedy: newRemedy,
    message: 'Remedy created successfully'
  };
};

export const getRemedies = async (patientId) => {
  await delay(800);
  
  const patientRemedies = remedies.filter(remedy => remedy.patient_id === patientId);
  
  return {
    success: true,
    remedies: patientRemedies,
    count: patientRemedies.length
  };
};

export const updateRemedyStatus = async (remedyId, status, userId) => {
  await delay(1000);
  
  const remedyIndex = remedies.findIndex(r => r.id === remedyId);
  if (remedyIndex === -1) {
    throw new Error('Remedy not found');
  }
  
  const remedy = remedies[remedyIndex];
  const oldStatus = remedy.status;
  remedy.status = status;
  
  // Set specific timestamps based on status
  if (status === 'active') {
    remedy.consent_given_at = new Date().toISOString();
  } else if (status === 'completed') {
    remedy.completed_at = new Date().toISOString();
  }
  
  // Log status change
  logAudit('remedy_status_changed', userId, 'remedy', remedyId, {
    old_status: oldStatus,
    new_status: status,
    remedy_title: remedy.title
  });
  
  return {
    success: true,
    remedy: remedy,
    message: `Remedy status updated to ${status}`
  };
};

export const giveConsent = async (remedyId, patientId) => {
  return await updateRemedyStatus(remedyId, 'active', patientId);
};

export const submitFeedback = async (feedbackData) => {
  await delay(1200);
  
  // Log feedback submission
  logAudit('feedback_submitted', feedbackData.patient_id, 'remedy_feedback', feedbackData.remedy_id, {
    rating: feedbackData.rating,
    effectiveness: feedbackData.effectiveness
  });
  
  return {
    success: true,
    feedback: {
      id: `feedback-${Date.now()}`,
      ...feedbackData,
      created_at: new Date().toISOString()
    },
    message: 'Feedback submitted successfully'
  };
};

export const getAuditLogs = async (limit = 50) => {
  await delay(600);
  
  return {
    success: true,
    logs: auditLogs.slice(0, limit),
    count: auditLogs.length
  };
};

export const getAllUsers = async () => {
  await delay(800);
  
  return {
    success: true,
    users: users,
    count: users.length
  };
};

export const updateUserStatus = async (userId, isActive) => {
  await delay(1000);
  
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    throw new Error('User not found');
  }
  
  users[userIndex].isActive = isActive;
  
  // Log status update
  logAudit('user_status_updated', 'user-3', 'user', userId, {
    new_status: isActive ? 'active' : 'inactive'
  });
  
  return {
    success: true,
    user: users[userIndex],
    message: `User ${isActive ? 'activated' : 'deactivated'} successfully`
  };
};

// Doctor verification functions
export const uploadVerificationDocument = async (doctorId, fileData) => {
  await delay(2000); // Simulate verification process
  
  const userIndex = users.findIndex(u => u.id === doctorId);
  if (userIndex === -1) {
    throw new Error('User not found');
  }
  
  users[userIndex].verificationStatus = 'verified';
  users[userIndex].isVerified = true;
  users[userIndex].verificationDocument = fileData.fileName;
  
  // Log verification
  logAudit('doctor_verified', doctorId, 'user', doctorId, {
    verification_document: fileData.fileName
  });
  
  return {
    success: true,
    user: users[userIndex],
    message: 'Document verified successfully'
  };
};

// Appointment functions
export const createAppointment = async (appointmentData) => {
  await delay(1500);
  
  const newAppointment = {
    id: `appointment-${Date.now()}`,
    ...appointmentData,
    duration: 45, // Fixed 45-minute duration
    status: 'scheduled',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  appointments.unshift(newAppointment);
  
  // Log appointment creation
  logAudit('appointment_scheduled', appointmentData.patient_id, 'appointment', newAppointment.id, {
    consultation_type: appointmentData.consultation_type,
    date: appointmentData.date,
    time: appointmentData.time,
    doctor_id: appointmentData.doctor_id
  });
  
  return {
    success: true,
    appointment: newAppointment,
    message: 'Appointment scheduled successfully'
  };
};

export const getAppointmentsForPatient = async (patientId) => {
  await delay(800);
  
  const patientAppointments = appointments.filter(apt => apt.patient_id === patientId);
  
  return {
    success: true,
    appointments: patientAppointments,
    count: patientAppointments.length
  };
};

export const getAppointmentsForDoctor = async (doctorId) => {
  await delay(800);
  
  const doctorAppointments = appointments.filter(apt => apt.doctor_id === doctorId);
  
  return {
    success: true,
    appointments: doctorAppointments,
    count: doctorAppointments.length
  };
};

export const getAllAppointments = async () => {
  await delay(800);
  
  return {
    success: true,
    appointments: appointments,
    count: appointments.length
  };
};

export const updateAppointmentStatus = async (appointmentId, status, userId) => {
  await delay(1000);
  
  const appointmentIndex = appointments.findIndex(a => a.id === appointmentId);
  if (appointmentIndex === -1) {
    throw new Error('Appointment not found');
  }
  
  const appointment = appointments[appointmentIndex];
  const oldStatus = appointment.status;
  appointment.status = status;
  appointment.updated_at = new Date().toISOString();
  
  // Log status change
  logAudit('appointment_status_changed', userId, 'appointment', appointmentId, {
    old_status: oldStatus,
    new_status: status,
    appointment_date: appointment.date,
    appointment_time: appointment.time
  });
  
  return {
    success: true,
    appointment: appointment,
    message: `Appointment status updated to ${status}`
  };
};

export const cancelAppointment = async (appointmentId, userId) => {
  return await updateAppointmentStatus(appointmentId, 'cancelled', userId);
};

export const getAvailableTimeSlots = async (date, doctorId) => {
  await delay(600);
  
  // Generate 45-minute time slots from 9:00 AM to 6:00 PM
  const timeSlots = [];
  const startHour = 9;
  const endHour = 18;
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 45) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      
      // Check if this slot is already booked
      const isBooked = appointments.some(apt => 
        apt.date === date && 
        apt.time === timeString && 
        apt.doctor_id === doctorId &&
        apt.status !== 'cancelled'
      );
      
      timeSlots.push({
        time: timeString,
        available: !isBooked,
        duration: 45
      });
    }
  }
  
  return {
    success: true,
    timeSlots: timeSlots,
    date: date
  };
};

// Exercise functions
const recordExercise = async (exerciseData) => {
  await delay(1200);
  
  const newExercise = {
    id: `ex-${Date.now()}`,
    userId: exerciseData.userId,
    exercise: exerciseData.exercise,
    category: exerciseData.category,
    duration: exerciseData.duration,
    caloriesBurned: exerciseData.caloriesBurned,
    date: exerciseData.date
  };
  
  exercises.unshift(newExercise);
  
  // Log audit event
  logAudit('exercise_recorded', exerciseData.userId, 'exercise', newExercise.id, {
    exercise: exerciseData.exercise,
    duration: exerciseData.duration,
    calories: exerciseData.caloriesBurned
  });
  
  return newExercise;
};

const getExercisesForUser = async (userId) => {
  await delay(800);
  return exercises.filter(ex => ex.userId === userId);
};

const updateUserGoals = async (userId, moveGoal, calorieGoal) => {
  await delay(600);
  userGoals[userId] = {
    moveGoal: moveGoal,
    calorieGoal: calorieGoal
  };
  
  logAudit('goals_updated', userId, 'user_goals', userId, {
    moveGoal: moveGoal,
    calorieGoal: calorieGoal
  });
};

const getUserGoals = async (userId) => {
  await delay(400);
  return userGoals[userId] || { moveGoal: 30, calorieGoal: 500 };
};

// Export all functions as default object
export default {
  signup,
  createDailyLog,
  getDailyLogs,
  getDailyLogsForDoctor,
  createRemedy,
  getRemedies,
  updateRemedyStatus,
  giveConsent,
  submitFeedback,
  getAuditLogs,
  getAllUsers,
  updateUserStatus,
  uploadVerificationDocument,
  createAppointment,
  getAppointmentsForPatient,
  getAppointmentsForDoctor,
  getAllAppointments,
  updateAppointmentStatus,
  cancelAppointment,
  getAvailableTimeSlots,
  recordExercise,
  getExercisesForUser,
  updateUserGoals,
  getUserGoals
};
