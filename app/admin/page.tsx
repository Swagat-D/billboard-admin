'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  BarChart3, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Filter,
  Search,
  Download,
  Bell,
  Settings,
  LogOut,
  User,
  TrendingUp,
  MapPin,
  Calendar
} from 'lucide-react';
import { Report, DashboardStats, User as UserType } from '@/lib/types';
import { formatDate, getStatusColor, getPriorityColor, cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
  loading?: boolean;
}

function StatsCard({ title, value, icon, color, trend, loading }: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 card-hover">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          {loading ? (
            <div className="h-8 w-20 bg-gray-200 animate-pulse rounded"></div>
          ) : (
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          )}
          {trend && (
            <p className="text-xs text-green-600 mt-1 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              {trend}
            </p>
          )}
        </div>
        <div className={cn("p-3 rounded-lg", color)}>
          {icon}
        </div>
      </div>
    </div>
  );
}

interface ReportCardProps {
  report: Report;
  onStatusChange: (id: string, status: Report['status'], actionTaken?: string) => void;
  loading?: boolean;
}

function ReportCard({ report, onStatusChange }: ReportCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [showActionInput, setShowActionInput] = useState(false);
  const [actionText, setActionText] = useState('');
  const [showDetails, setShowDetails] = useState(false);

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

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'medium': return <Clock className="h-4 w-4 text-yellow-600" />;
      default: return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden card-hover">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">
                Report #{report.id}
              </h3>
              <span className={cn("px-2 py-1 rounded-full text-xs font-medium border", getStatusColor(report.status))}>
                {report.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className={cn("px-2 py-1 rounded-full text-xs font-medium flex items-center", getPriorityColor(report.priority))}>
                {getPriorityIcon(report.priority)}
                <span className="ml-1">{report.priority.toUpperCase()}</span>
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>{report.userName}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span>{report.location}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{formatDate(report.createdAt)}</span>
              </div>
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                <span className="capitalize">{report.category.replace('_', ' ')}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="ml-4 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {showDetails ? 'Less' : 'More'}
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="px-6 py-4 border-b border-gray-100">
        <p className="text-gray-700 text-sm leading-relaxed">{report.description}</p>
        {report.imageUrl && (
          <div className="mt-4">
            <Image
              src={report.imageUrl}
              alt="Report evidence"
              width={640}
              height={192}
              className="w-full max-w-sm h-48 object-cover rounded-lg border border-gray-200"
            />
          </div>
        )}
      </div>

      {/* Contact Info (shown when expanded) */}
      {showDetails && (report.email || report.phone) && (
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Contact Information</h4>
          <div className="space-y-1 text-sm text-gray-600">
            {report.email && <p>Email: {report.email}</p>}
            {report.phone && <p>Phone: {report.phone}</p>}
          </div>
        </div>
      )}

      {/* Action Taken */}
      {report.actionTaken && (
        <div className="px-6 py-4 bg-green-50 border-b border-gray-100">
          <h4 className="text-sm font-medium text-green-800 mb-2 flex items-center">
            <CheckCircle className="h-4 w-4 mr-2" />
            Action Taken
          </h4>
          <p className="text-sm text-green-700">{report.actionTaken}</p>
        </div>
      )}

      {/* Action Input */}
      {showActionInput && (
        <div className="px-6 py-4 bg-blue-50 border-b border-gray-100">
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Describe the action taken:
          </label>
          <textarea
            value={actionText}
            onChange={(e) => setActionText(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Enter details about the action taken..."
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleActionTaken}
              disabled={!actionText.trim() || isUpdating}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              {isUpdating ? 'Saving...' : 'Save Action'}
            </button>
            <button
              onClick={() => {
                setShowActionInput(false);
                setActionText('');
              }}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="px-6 py-4">
        {report.status === 'pending' && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleStatusChange('reviewed')}
              disabled={isUpdating}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {isUpdating ? 'Updating...' : 'Mark as Reviewed'}
            </button>
            <button
              onClick={() => handleStatusChange('action_taken')}
              disabled={isUpdating}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Action Taken
            </button>
            <button
              onClick={() => handleStatusChange('rejected')}
              disabled={isUpdating}
              className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              Reject
            </button>
          </div>
        )}

        {report.status === 'reviewed' && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleStatusChange('action_taken')}
              disabled={isUpdating}
              className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Action Taken
            </button>
            <button
              onClick={() => handleStatusChange('pending')}
              disabled={isUpdating}
              className="px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors"
            >
              Back to Pending
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Report['status']>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<UserType | null>(null);
  const [showProfile, setShowProfile] = useState(false);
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
      setUser({
        id: 'admin_001',
        name: 'Admin User',
        email: 'admin@billboard.com',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
      });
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

  const exportData = () => {
    const dataStr = JSON.stringify(filteredReports, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `billboard_reports_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  useEffect(() => {
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const filteredReports = reports.filter(report => {
    const matchesFilter = filter === 'all' || report.status === filter;
    const matchesSearch = searchTerm === '' || 
      report.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mr-3">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">
                Billboard Admin Dashboard
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Image
                    src={user?.avatar ?? 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'}
                    alt={user?.name ?? 'Admin User'}
                    className="h-8 w-8 rounded-full"
                  />
                  <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                </button>
                
                {showProfile && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 animate-scale-in">
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Settings className="h-4 w-4 mr-3" />
                      Settings
                    </a>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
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
              icon={<FileText className="h-6 w-6 text-white" />}
              color="bg-gradient-to-r from-blue-500 to-blue-600"
              trend="+12% from last month"
              loading={loading}
            />
            <StatsCard
              title="Pending Review"
              value={stats.pendingReports}
              icon={<Clock className="h-6 w-6 text-white" />}
              color="bg-gradient-to-r from-yellow-500 to-orange-500"
              trend="+5% from last week"
              loading={loading}
            />
            <StatsCard
              title="Action Taken"
              value={stats.actionTakenReports}
              icon={<CheckCircle className="h-6 w-6 text-white" />}
              color="bg-gradient-to-r from-green-500 to-green-600"
              trend="+18% resolution rate"
              loading={loading}
            />
            <StatsCard
              title="This Month"
              value={stats.reportsThisMonth}
              icon={<TrendingUp className="h-6 w-6 text-white" />}
              color="bg-gradient-to-r from-purple-500 to-purple-600"
              trend={`Avg: ${stats.averageResponseTime}`}
              loading={loading}
            />
          </div>
        )}

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={filter}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Reports</option>
                  <option value="pending">Pending</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="action_taken">Action Taken</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Export */}
            <button
              onClick={exportData}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="space-y-6">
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
            <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
            <p className="text-gray-600">
              {searchTerm ? `No reports match "${searchTerm}"` : 'No reports match the selected filter.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}