import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { MOCK_REPORTS, generateStats } from '@/lib/data';
import { Report } from '@/lib/types';

// In-memory storage for demo (use database in production)
const reports = [...MOCK_REPORTS];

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
    return NextResponse.json(generateStats(reports));
  }

  // Sort reports by creation date (newest first)
  const sortedReports = reports.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json(sortedReports);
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

// Create a new report (bonus feature)
export async function POST(request: NextRequest) {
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
    const reportData = await request.json();
    
    const newReport: Report = {
      id: (reports.length + 1).toString(),
      userId: `user_${Date.now()}`,
      userName: reportData.userName,
      email: reportData.email,
      phone: reportData.phone,
      location: reportData.location,
      description: reportData.description,
      imageUrl: reportData.imageUrl,
      status: 'pending',
      priority: reportData.priority || 'medium',
      category: reportData.category || 'other',
      createdAt: new Date().toISOString(),
      coordinates: reportData.coordinates
    };

    reports.unshift(newReport); // Add to beginning of array

    return NextResponse.json({ 
      success: true, 
      report: newReport 
    });

  } catch (error) {
    console.error('Create report error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}