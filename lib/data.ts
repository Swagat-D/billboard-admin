import { Report, DashboardStats } from './types';

export const MOCK_REPORTS: Report[] = [
  {
    id: '1',
    userId: 'user_001',
    userName: 'John Doe',
    email: 'john@example.com',
    phone: '+91 9876543210',
    location: 'Park Street, Kolkata, West Bengal',
    description: 'Illegal billboard blocking traffic view near the metro station. The structure appears to be installed without proper permits and is creating visibility issues for drivers.',
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
    status: 'pending',
    priority: 'high',
    category: 'illegal_placement',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5726, longitude: 88.3639 }
  },
  {
    id: '2',
    userId: 'user_002',
    userName: 'Priya Sharma',
    email: 'priya@example.com',
    location: 'Salt Lake City Center, Kolkata',
    description: 'Unauthorized advertisement on government property violating municipal guidelines.',
    status: 'reviewed',
    priority: 'medium',
    category: 'content_violation',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5675, longitude: 88.4328 }
  },
  {
    id: '3',
    userId: 'user_003',
    userName: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    location: 'Howrah Bridge Area',
    description: 'Billboard too close to heritage site, violating preservation guidelines.',
    status: 'action_taken',
    priority: 'high',
    category: 'illegal_placement',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    actionTaken: 'Billboard removed by municipal authorities on [DATE]. Fine imposed on the advertiser. Site inspected and cleared for heritage compliance.',
    coordinates: { latitude: 22.5851, longitude: 88.3467 }
  },
  {
    id: '4',
    userId: 'user_004',
    userName: 'Anita Das',
    email: 'anita@example.com',
    location: 'Esplanade, Kolkata',
    description: 'Billboard content violates advertising guidelines with inappropriate imagery.',
    status: 'pending',
    priority: 'medium',
    category: 'content_violation',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5657, longitude: 88.3497 }
  },
  {
    id: '5',
    userId: 'user_005',
    userName: 'Suresh Patel',
    location: 'New Market Area',
    description: 'Oversized billboard causing safety concerns and blocking emergency exit routes.',
    status: 'rejected',
    priority: 'low',
    category: 'safety_hazard',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5563, longitude: 88.3519 }
  },
  {
    id: '6',
    userId: 'user_006',
    userName: 'Maya Banerjee',
    location: 'Gariahat Market, Kolkata',
    description: 'Multiple billboards installed without environmental clearance in residential area.',
    status: 'reviewed',
    priority: 'high',
    category: 'illegal_placement',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5186, longitude: 88.3639 }
  }
];

export const generateStats = (reports: Report[]): DashboardStats => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  return {
    totalReports: reports.length,
    pendingReports: reports.filter(r => r.status === 'pending').length,
    reviewedReports: reports.filter(r => r.status === 'reviewed').length,
    actionTakenReports: reports.filter(r => r.status === 'action_taken').length,
    rejectedReports: reports.filter(r => r.status === 'rejected').length,
    reportsToday: reports.filter(r => new Date(r.createdAt) >= today).length,
    reportsThisWeek: reports.filter(r => new Date(r.createdAt) >= weekAgo).length,
    reportsThisMonth: reports.filter(r => new Date(r.createdAt) >= monthAgo).length,
    averageResponseTime: '2.3 days',
    complianceRate: 87.5
  };
};