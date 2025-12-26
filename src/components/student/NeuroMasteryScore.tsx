import { Brain, Zap, TrendingUp } from 'lucide-react';

interface NeuroMasteryScoreProps {
  score: number;
  maxScore: number;
}

export function NeuroMasteryScore({ score, maxScore }: NeuroMasteryScoreProps) {
  const percentage = (score / maxScore) * 100;
  
  return (
    <div className="glass-card p-6 glow-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Neuro-Mastery Score</h3>
            <p className="text-sm text-muted-foreground">Your knowledge strength</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-secondary">
          <TrendingUp className="h-4 w-4" />
          <span className="text-sm font-medium">+5 this week</span>
        </div>
      </div>
      
      <div className="relative">
        {/* Score display */}
        <div className="flex items-end gap-2 mb-4">
          <span className="text-5xl font-bold text-gradient-primary">{score}</span>
          <span className="text-2xl text-muted-foreground mb-1">/ {maxScore}</span>
        </div>
        
        {/* Progress bar */}
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{ 
              width: `${percentage}%`,
              background: 'linear-gradient(90deg, hsl(160 84% 39%) 0%, hsl(263 70% 58%) 100%)'
            }}
          />
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <span className="text-muted-foreground">Mastered</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground">Needs Work</span>
          </div>
        </div>
      </div>
    </div>
  );
}
