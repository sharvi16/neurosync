import { useAuth, UserRole, roleDisplayNames } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Shield, School, GraduationCap, BookOpen, Zap } from 'lucide-react';
import { Navigate } from 'react-router-dom';

interface RoleOption {
  role: UserRole;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  color: string;
}

const roleOptions: RoleOption[] = [
  {
    role: 'super_admin',
    label: 'Super Admin',
    icon: Shield,
    description: 'Full platform access & control',
    color: 'text-primary',
  },
  {
    role: 'school_admin',
    label: 'School Admin',
    icon: School,
    description: 'Manage your school & staff',
    color: 'text-secondary',
  },
  {
    role: 'teacher',
    label: 'Teacher',
    icon: BookOpen,
    description: 'Manage classes & students',
    color: 'text-primary',
  },
  {
    role: 'student',
    label: 'Student',
    icon: GraduationCap,
    description: 'Access courses & assignments',
    color: 'text-secondary',
  },
];

export default function Login() {
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-background bg-grid flex flex-col">
      {/* Ambient glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-2xl">
          {/* Logo & Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-primary/20 mb-6 animate-pulse-glow">
              <Zap className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Welcome to <span className="text-gradient-primary">NeuroSync</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Select your role to access the learning platform
            </p>
          </div>

          {/* Role Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {roleOptions.map((option, index) => (
              <Button
                key={option.role}
                variant="role"
                onClick={() => login(option.role)}
                className="group animate-fade-in min-h-[160px]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`h-16 w-16 rounded-xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 ${option.color}`}>
                  <option.icon className="h-8 w-8" />
                </div>
                <span className="text-xl font-semibold text-foreground">{option.label}</span>
                <span className="text-sm text-muted-foreground">{option.description}</span>
              </Button>
            ))}
          </div>

          {/* Footer note */}
          <p className="text-center text-sm text-muted-foreground mt-8 animate-fade-in" style={{ animationDelay: '400ms' }}>
            This is a demo login. Click any role to explore the platform.
          </p>
        </div>
      </div>
    </div>
  );
}
