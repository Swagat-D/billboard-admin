import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { Report, DashboardStats } from '@/lib/types';

// Mock data - In production, this would come from a database
const MOCK_REPORTS: Report[] = [
  {
    id: '1',
    userId: 'user_001',
    userName: 'John Doe',
    location: 'Park Street, Kolkata',
    description: 'Illegal billboard blocking traffic view',
    imageUrl: 'https://via.placeholder.com/400x300',
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5726, longitude: 88.3639 }
  },
  {
    id: '2',
    userId: 'user_002',
    userName: 'Priya Sharma',
    location: 'Salt Lake, Kolkata',
    description: 'Unauthorized advertisement on government property',
    status: 'reviewed',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5675, longitude: 88.4328 }
  },
  {
    id: '3',
    userId: 'user_003',
    userName: 'Rajesh Kumar',
    location: 'Howrah Bridge Area',
    description: 'Billboard too close to heritage site',
    status: 'action_taken',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    actionTaken: 'Billboard removed by municipal authorities',
    coordinates: { latitude: 22.5851, longitude: 88.3467 }
  },
  {
    id: '4',
    userId: 'user_004',
    userName: 'Anita Das',
    location: 'Esplanade, Kolkata',
    description: 'Billboard content violates advertising guidelines',
    status: 'pending',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5657, longitude: 88.3497 }
  },
  {
    id: '5',
    userId: 'user_005',
    userName: 'Suresh Patel',
    location: 'New Market Area',
    description: 'Oversized billboard causing safety concerns',
    status: 'rejected',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    coordinates: { latitude: 22.5563, longitude: 88.3519 }
  }
];

// In-memory storage for demo (use database in production)
const reports = [...MOCK_REPORTS];

function generateStats(): DashboardStats {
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
  };
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const token = authHeader.substring(7);
  const isValid = verifyToken(token);
  
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get('type');

  if (type === 'stats') {
    return NextResponse.json(generateStats());
  }

  return NextResponse.json(reports);
}

export async function PATCH(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const token = authHeader.substring(7);
  const isValid = verifyToken(token);
  
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  try {
    const { id, status, actionTaken } = await request.json();

    const reportIndex = reports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    // Update report
    reports[reportIndex] = {
      ...reports[reportIndex],
      status,
      reviewedAt: new Date().toISOString(),
      ...(actionTaken && { actionTaken })
    };

    return NextResponse.json({ 
      success: true, 
      report: reports[reportIndex] 
    });

  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}