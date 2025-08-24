'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { COLORS } from '@/lib/theme';
import { Report, DashboardStats } from '@/lib/types';

interface StatsCardProps {
  title: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

function StatsCard({ title, value, color, icon }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium" style={{ color: COLORS.text.secondary }}>
            {title}
          </p>
          <p className="text-3xl font-bold mt-1" style={{ color: COLORS.text.primary }}>
            {value}
          </p>
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: color + '20' }}>
          {icon}
        </div>
      </div>
    </div>
  );
}

interface ReportCardProps {
  report: Report;
  onStatusChange: (id: string, status: Report['status'], actionTaken?: string) => void;
}

function ReportCard({ report, onStatusChange }: ReportCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [showActionInput, setShowActionInput] = useState(false);
  const [actionText, setActionText] = useState('');

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending': return COLORS.warning;
      case 'reviewed': return COLORS.info;
      case 'action_taken': return COLORS.success;
      case 'rejected': return COLORS.error;
      default: return COLORS.gray[500];
    }
  };

  const getStatusBg = (status: Report['status']) => {
    switch (status) {
      case 'pending': return COLORS.billboard.pending;
      case 'reviewed': return COLORS.billboard.detection;
      case 'action_taken': return COLORS.billboard.approved;
      case 'rejected': return COLORS.billboard.rejected;
      default: return COLORS.gray[100];
    }
  };

  const handleStatusChange = async (newStatus: Report['status']) => {
    if (newStatus === 'action_taken') {
      setShowActionInput(true);
      return;
    }
    
    setIsUpdating(true);
    await onStatusChange(report.id, newStatus);
    setIsUpdating(false);
  };

  const handleActionTaken = async () => {
    if (!actionText.trim()) return;
    
    setIsUpdating(true);
    await onStatusChange(report.id, 'action_taken', actionText);
    setIsUpdating(false);
    setShowActionInput(false);
    setActionText('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2" style={{ color: COLORS.text.primary }}>
            Report #{report.id}
          </h3>
          <p className="text-sm mb-1" style={{ color: COLORS.text.secondary }}>
            <strong>Reporter:</strong> {report.userName}
          </p>
          <p className="text-sm mb-1" style={{ color: COLORS.text.secondary }}>
            <strong>Location:</strong> {report.location}
          </p>
          <p className="text-sm mb-3" style={{ color: COLORS.text.secondary }}>
            <strong>Date:</strong> {new Date(report.createdAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center">
          <span 
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{ 
              backgroundColor: getStatusBg(report.status),
              color: getStatusColor(report.status)
            }}
          >
            {report.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium mb-2" style={{ color: COLORS.text.primary }}>
          Description:
        </p>
        <p className="text-sm" style={{ color: COLORS.text.secondary }}>
          {report.description}
        </p>
      </div>

      {report.actionTaken && (
        <div className="mb-4 p-3 rounded-md" style={{ backgroundColor: COLORS.billboard.approved }}>
          <p className="text-sm font-medium mb-1" style={{ color: COLORS.success }}>
            Action Taken:
          </p>
          <p className="text-sm" style={{ color: COLORS.text.primary }}>
            {report.actionTaken}
          </p>
        </div>
      )}

      {showActionInput && (
        <div className="mb-4 p-4 border rounded-md" style={{ borderColor: COLORS.gray[300] }}>
          <label className="block text-sm font-medium mb-2" style={{ color: COLORS.text.primary }}>
            Describe the action taken:
          </label>
          <textarea
            value={actionText}
            onChange={(e) => setActionText(e.target.value)}
            className="w-full p-3 border rounded-md resize-none focus:outline-none focus:ring-2"
            style={{ 
              borderColor: COLORS.gray[300],
              outline: `2px solid ${COLORS.primary[500]}`,
              outlineOffset: '2px',
            }}
            rows={3}
            placeholder="Enter details about the action taken..."
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleActionTaken}
              disabled={!actionText.trim() || isUpdating}
              className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
              style={{ backgroundColor: COLORS.success }}
            >
              {isUpdating ? 'Saving...' : 'Save Action'}
            </button>
            <button
              onClick={() => {
                setShowActionInput(false);
                setActionText('');
              }}
              className="px-4 py-2 text-sm font-medium rounded-md"
              style={{ 
                backgroundColor: COLORS.gray[100],
                color: COLORS.text.secondary
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {report.status === 'pending' && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleStatusChange('reviewed')}
            disabled={isUpdating}
            className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
            style={{ backgroundColor: COLORS.info }}
          >
            {isUpdating ? 'Updating...' : 'Mark as Reviewed'}
          </button>
          <button
            onClick={() => handleStatusChange('action_taken')}
            disabled={isUpdating}
            className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
            style={{ backgroundColor: COLORS.success }}
          >
            Action Taken
          </button>
          <button
            onClick={() => handleStatusChange('rejected')}
            disabled={isUpdating}
            className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
            style={{ backgroundColor: COLORS.error }}
          >
            Reject
          </button>
        </div>
      )}

      {report.status === 'reviewed' && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleStatusChange('action_taken')}
            disabled={isUpdating}
            className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
            style={{ backgroundColor: COLORS.success }}
          >
            Action Taken
          </button>
          <button
            onClick={() => handleStatusChange('pending')}
            disabled={isUpdating}
            className="px-4 py-2 text-white text-sm font-medium rounded-md disabled:opacity-50"
            style={{ backgroundColor: COLORS.warning }}
          >
            Back to Pending
          </button>
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Report['status']>('all');
  const router = useRouter();

  const getAuthToken = () => {
    const cookies = document.cookie.split(';');
    const tokenCookie = cookies.find(cookie => cookie.trim().startsWith('admin-token='));
    return tokenCookie ? tokenCookie.split('=')[1] : null;
  };

  const fetchData = async () => {
    const token = getAuthToken();
    if (!token) {
      router.push('/');
      return;
    }

    try {
      const [statsResponse, reportsResponse] = await Promise.all([
        fetch('/api/reports?type=stats', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('/api/reports', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      if (!statsResponse.ok || !reportsResponse.ok) {
        throw new Error('Failed to fetch data');
      }

      const [statsData, reportsData] = await Promise.all([
        statsResponse.json(),
        reportsResponse.json()
      ]);

      setStats(statsData);
      setReports(reportsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: Report['status'], actionTaken?: string) => {
    const token = getAuthToken();
    if (!token) return;

    try {
      const response = await fetch('/api/reports', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ id, status, actionTaken })
      });

      if (response.ok) {
        // Refresh data
        await fetchData();
      }
    } catch (error) {
      console.error('Error updating report:', error);
    }
  };

  const handleLogout = () => {
    document.cookie = 'admin-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    router.push('/');
  };

  useEffect(() => {
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: COLORS.gray[50] }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: COLORS.primary[500] }}></div>
          <p style={{ color: COLORS.text.secondary }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const filteredReports = filter === 'all' 
    ? reports 
    : reports.filter(report => report.status === filter);

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.gray[50] }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" style={{ borderColor: COLORS.gray[200] }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div 
                className="h-8 w-8 rounded-full flex items-center justify-center mr-3"
                style={{ backgroundColor: COLORS.primary[500] }}
              >
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h1 className="text-xl font-semibold" style={{ color: COLORS.text.primary }}>
                Billboard Admin Dashboard
              </h1>
            </div>
            
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium rounded-md text-white"
              style={{ backgroundColor: COLORS.error }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Reports"
              value={stats.totalReports}
              color={COLORS.primary[500]}
              icon={
                <svg className="h-6 w-6" style={{ color: COLORS.primary[500] }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
            />
            <StatsCard
              title="Pending Review"
              value={stats.pendingReports}
              color={COLORS.warning}
              icon={
                <svg className="h-6 w-6" style={{ color: COLORS.warning }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatsCard
              title="Action Taken"
              value={stats.actionTakenReports}
              color={COLORS.success}
              icon={
                <svg className="h-6 w-6" style={{ color: COLORS.success }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatsCard
              title="This Month"
              value={stats.reportsThisMonth}
              color={COLORS.info}
              icon={
                <svg className="h-6 w-6" style={{ color: COLORS.info }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />
          </div>
        )}

        {/* Filter Buttons */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'reviewed', 'action_taken', 'rejected'].map((filterOption) => (
              <button
                key={filterOption}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onClick={() => setFilter(filterOption as any)}
                className="px-4 py-2 text-sm font-medium rounded-md transition-colors"
                style={{
                  backgroundColor: filter === filterOption ? COLORS.primary[500] : 'white',
                  color: filter === filterOption ? 'white' : COLORS.text.secondary,
                  border: `1px solid ${filter === filterOption ? COLORS.primary[500] : COLORS.gray[300]}`
                }}
              >
                {filterOption === 'all' ? 'All Reports' : filterOption.replace('_', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredReports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 mb-4" style={{ color: COLORS.text.disabled }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-lg font-medium mb-2" style={{ color: COLORS.text.primary }}>
              No reports found
            </p>
            <p style={{ color: COLORS.text.secondary }}>
              No reports match the selected filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}