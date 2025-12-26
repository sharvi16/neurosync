import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { KnowledgeGraph } from '@/components/student/KnowledgeGraph';
import { NeuroMasteryScore } from '@/components/student/NeuroMasteryScore';
import { CurrentProjectCard } from '@/components/student/CurrentProjectCard';
import { AdaptiveHomeworkCard } from '@/components/student/AdaptiveHomeworkCard';
import { QuizModal } from '@/components/student/QuizModal';
import { Zap } from 'lucide-react';

export default function StudentDashboard() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Your <span className="text-gradient-primary">Brain Twin</span>
              </h1>
              <p className="text-muted-foreground">
                Watch your knowledge grow in real-time
              </p>
            </div>
          </div>
        </div>

        {/* Main split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Knowledge Graph */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <NeuroMasteryScore score={78} maxScore={100} />
            
            <div className="glass-card p-6 glow-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Knowledge Constellation</h3>
                <span className="text-sm text-muted-foreground">Click nodes to explore</span>
              </div>
              <KnowledgeGraph />
            </div>
          </div>

          {/* Right Column - Active Tasks */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <CurrentProjectCard
              title="Build a React Website"
              progress={45}
              isBlocked={true}
              blockedReason="Locked: Requires Mastery in JavaScript Arrays"
            />
            
            <AdaptiveHomeworkCard
              title="Mini-Game: Array Methods"
              description="Master filter(), map(), and reduce() through interactive challenges"
              xpReward={15}
              linkedBlockage="JavaScript Arrays → React Website Project"
              onStartPractice={() => setIsQuizOpen(true)}
            />

            {/* Additional stats card */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Today's Progress</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <p className="text-2xl font-bold text-secondary">3</p>
                  <p className="text-xs text-muted-foreground mt-1">Concepts Mastered</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <p className="text-2xl font-bold text-primary">45</p>
                  <p className="text-xs text-muted-foreground mt-1">XP Earned</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <p className="text-2xl font-bold text-foreground">2h</p>
                  <p className="text-xs text-muted-foreground mt-1">Study Time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </Layout>
  );
}
