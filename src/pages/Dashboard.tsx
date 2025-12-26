import { useAuth } from '@/contexts/AuthContext';
import { Layout } from '@/components/Layout';
import { SuperAdminView } from '@/components/dashboard/SuperAdminView';
import { SchoolAdminView } from '@/components/dashboard/SchoolAdminView';
import { 
  Users, 
  School, 
  BookOpen, 
  TrendingUp, 
  Calendar, 
  Bell,
  ArrowUpRight,
  Zap
} from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  trend: 'up' | 'down';
}

const getStatsForRole = (role: string): StatCard[] => {
  switch (role) {
    case 'super_admin':
      return [
        { title: 'Total Schools', value: '247', change: '+12%', icon: School, trend: 'up' },
        { title: 'Active Users', value: '45,231', change: '+8%', icon: Users, trend: 'up' },
        { title: 'Courses Created', value: '1,892', change: '+23%', icon: BookOpen, trend: 'up' },
        { title: 'Platform Uptime', value: '99.9%', change: '+0.1%', icon: TrendingUp, trend: 'up' },
      ];
    case 'school_admin':
      return [
        { title: 'Total Teachers', value: '48', change: '+3', icon: Users, trend: 'up' },
        { title: 'Total Students', value: '1,247', change: '+52', icon: Users, trend: 'up' },
        { title: 'Active Courses', value: '86', change: '+7', icon: BookOpen, trend: 'up' },
        { title: 'Avg. Performance', value: '87%', change: '+2%', icon: TrendingUp, trend: 'up' },
      ];
    case 'teacher':
      return [
        { title: 'My Classes', value: '5', change: '', icon: BookOpen, trend: 'up' },
        { title: 'Total Students', value: '142', change: '+8', icon: Users, trend: 'up' },
        { title: 'Assignments Due', value: '12', change: '', icon: Calendar, trend: 'up' },
        { title: 'Class Average', value: '84%', change: '+3%', icon: TrendingUp, trend: 'up' },
      ];
    case 'student':
      return [
        { title: 'Enrolled Courses', value: '6', change: '', icon: BookOpen, trend: 'up' },
        { title: 'Completed', value: '23', change: '+2', icon: TrendingUp, trend: 'up' },
        { title: 'Pending Tasks', value: '7', change: '', icon: Calendar, trend: 'up' },
        { title: 'Overall Grade', value: 'A-', change: '+4%', icon: TrendingUp, trend: 'up' },
      ];
    default:
      return [];
  }
};

export default function Dashboard() {
  const { currentRole, getRoleDisplayName } = useAuth();
  const stats = getStatsForRole(currentRole || '');

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6">
        {/* Welcome Header */}
        <div className="animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                Welcome back, <span className="text-gradient-primary">{getRoleDisplayName()}</span>
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground">
                Here's what's happening with your platform today.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className="glass-card p-4 sm:p-6 glow-border animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                {stat.change && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-secondary">
                    {stat.change}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                )}
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Role Specific Views */}
        {currentRole === 'super_admin' && (
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <SuperAdminView />
          </div>
        )}

        {currentRole === 'school_admin' && (
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <SchoolAdminView />
          </div>
        )}

        {/* Quick Actions - Only show for non-admin roles or if needed */}
        {!['super_admin', 'school_admin'].includes(currentRole || '') && (
          <div className="glass-card p-4 sm:p-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      New activity notification {i}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {i} hour{i > 1 ? 's' : ''} ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
