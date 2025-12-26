import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  School,
  BookOpen,
  GraduationCap,
  Settings,
  BarChart3,
  FileText,
  Calendar,
  MessageSquare,
  Bell,
  Zap,
  Activity,
} from 'lucide-react';

interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Common
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard, roles: ['super_admin', 'school_admin', 'teacher', 'student'] },
  
  // Super Admin
  { title: 'All Schools', url: '/schools', icon: School, roles: ['super_admin'] },
  { title: 'Platform Analytics', url: '/analytics', icon: BarChart3, roles: ['super_admin'] },
  { title: 'System Settings', url: '/system-settings', icon: Settings, roles: ['super_admin'] },
  
  // School Admin
  { title: 'Teachers', url: '/teachers', icon: Users, roles: ['school_admin'] },
  { title: 'Students', url: '/students', icon: GraduationCap, roles: ['school_admin'] },
  { title: 'School Reports', url: '/reports', icon: FileText, roles: ['school_admin'] },
  
  // Teacher
  { title: 'Live Classroom', url: '/teacher', icon: Activity, roles: ['teacher'] },
  { title: 'My Classes', url: '/classes', icon: BookOpen, roles: ['teacher'] },
  { title: 'Assignments', url: '/assignments', icon: FileText, roles: ['teacher'] },
  { title: 'Gradebook', url: '/gradebook', icon: BarChart3, roles: ['teacher'] },
  
  // Student
  { title: 'My Courses', url: '/courses', icon: BookOpen, roles: ['student'] },
  { title: 'Assignments', url: '/my-assignments', icon: FileText, roles: ['student'] },
  { title: 'Grades', url: '/grades', icon: BarChart3, roles: ['student'] },
  
  // Common utilities
  { title: 'Calendar', url: '/calendar', icon: Calendar, roles: ['super_admin', 'school_admin', 'teacher', 'student'] },
  { title: 'Messages', url: '/messages', icon: MessageSquare, roles: ['super_admin', 'school_admin', 'teacher', 'student'] },
  { title: 'Notifications', url: '/notifications', icon: Bell, roles: ['super_admin', 'school_admin', 'teacher', 'student'] },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const { currentRole } = useAuth();
  const location = useLocation();
  const collapsed = state === 'collapsed';

  const filteredItems = navItems.filter(item => 
    currentRole && item.roles.includes(currentRole)
  );

  const mainItems = filteredItems.filter(item => 
    ['Dashboard', 'All Schools', 'Platform Analytics', 'System Settings', 'Teachers', 'Students', 'School Reports', 'Live Classroom', 'My Classes', 'Assignments', 'Gradebook', 'My Courses', 'Grades'].includes(item.title)
  );

  const utilityItems = filteredItems.filter(item => 
    ['Calendar', 'Messages', 'Notifications'].includes(item.title)
  );

  return (
    <Sidebar className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <h1 className="text-lg font-bold text-foreground">NeuroSync</h1>
              <p className="text-xs text-muted-foreground">Learning Platform</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs text-muted-foreground uppercase tracking-wider px-2 mb-2">
            {!collapsed && 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item, index) => (
                <SidebarMenuItem key={item.url} style={{ animationDelay: `${index * 50}ms` }} className="animate-slide-in">
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-all duration-200"
                      activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {!collapsed && <span className="text-sm font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {utilityItems.length > 0 && (
          <SidebarGroup className="mt-4">
            <SidebarGroupLabel className="text-xs text-muted-foreground uppercase tracking-wider px-2 mb-2">
              {!collapsed && 'Utilities'}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {utilityItems.map((item, index) => (
                  <SidebarMenuItem key={item.url} style={{ animationDelay: `${(mainItems.length + index) * 50}ms` }} className="animate-slide-in">
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-all duration-200"
                        activeClassName="bg-primary/10 text-primary border-l-2 border-primary"
                      >
                        <item.icon className="h-5 w-5 shrink-0" />
                        {!collapsed && <span className="text-sm font-medium">{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
