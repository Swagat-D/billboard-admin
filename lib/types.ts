export interface Report {
  id: string;
  userId: string;
  userName: string;
  email?: string;
  phone?: string;
  location: string;
  description: string;
  imageUrl?: string;
  status: 'pending' | 'reviewed' | 'action_taken' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
  actionTaken?: string;
  priority: 'low' | 'medium' | 'high';
  category: 'illegal_placement' | 'safety_hazard' | 'content_violation' | 'size_violation' | 'other';
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface DashboardStats {
  totalReports: number;
  pendingReports: number;
  reviewedReports: number;
  actionTakenReports: number;
  rejectedReports: number;
  reportsToday: number;
  reportsThisWeek: number;
  reportsThisMonth: number;
  averageResponseTime: string;
  complianceRate: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'moderator';
  avatar?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  message?: string;
  user?: User;
}

export interface NotificationData {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}