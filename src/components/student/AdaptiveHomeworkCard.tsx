import { Sparkles, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdaptiveHomeworkCardProps {
  title: string;
  description: string;
  xpReward: number;
  linkedBlockage: string;
  onStartPractice: () => void;
}

export function AdaptiveHomeworkCard({ 
  title, 
  description, 
  xpReward, 
  linkedBlockage,
  onStartPractice 
}: AdaptiveHomeworkCardProps) {
  return (
    <div className="glass-card p-6 glow-border group hover:border-secondary/50 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
            <Sparkles className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recommended Practice</h3>
            <p className="text-sm text-muted-foreground">AI-curated for you</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/20 text-secondary">
          <Zap className="h-4 w-4" />
          <span className="text-sm font-semibold">+{xpReward} XP</span>
        </div>
      </div>

      {/* Practice details */}
      <div className="mb-4">
        <h4 className="text-base font-medium text-foreground mb-1">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {/* Linked blockage */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <p className="text-sm text-primary">
          Unlocks: <span className="font-medium">{linkedBlockage}</span>
        </p>
      </div>

      <Button 
        variant="glow" 
        className="w-full group/btn"
        onClick={onStartPractice}
      >
        <span>Start Practice</span>
        <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}
