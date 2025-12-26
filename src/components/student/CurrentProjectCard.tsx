import { Lock, AlertTriangle, Code } from 'lucide-react';

interface CurrentProjectCardProps {
  title: string;
  progress: number;
  isBlocked: boolean;
  blockedReason?: string;
}

export function CurrentProjectCard({ title, progress, isBlocked, blockedReason }: CurrentProjectCardProps) {
  return (
    <div className="glass-card p-6 glow-border">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Code className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Current Project</h3>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        </div>
        {isBlocked && (
          <div className="h-8 w-8 rounded-lg bg-destructive/20 flex items-center justify-center">
            <Lock className="h-4 w-4 text-destructive" />
          </div>
        )}
      </div>

      {/* Progress section */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Progress</span>
          <span className="text-sm font-medium text-foreground">{progress}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Blocked alert */}
      {isBlocked && blockedReason && (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/30">
          <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-destructive">Project Blocked</p>
            <p className="text-sm text-muted-foreground mt-1">{blockedReason}</p>
          </div>
        </div>
      )}
    </div>
  );
}
