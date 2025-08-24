export interface Report {
  id: string;
  userId: string;
  userName: string;
  location: string;
  description: string;
  imageUrl?: string;
  status: 'pending' | 'reviewed' | 'action_taken' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
  actionTaken?: string;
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
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  message?: string;
}