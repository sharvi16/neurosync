import { useState } from 'react';
import { X, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const quizQuestion = {
  question: "Which array method is used to create a new array with all elements that pass a test?",
  options: [
    { id: 'a', text: 'map()', isCorrect: false },
    { id: 'b', text: 'filter()', isCorrect: true },
    { id: 'c', text: 'reduce()', isCorrect: false },
    { id: 'd', text: 'forEach()', isCorrect: false },
  ],
  explanation: "The filter() method creates a new array with all elements that pass the test implemented by the provided function.",
};

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer) {
      setHasSubmitted(true);
    }
  };

  const handleClose = () => {
    setSelectedAnswer(null);
    setHasSubmitted(false);
    onClose();
  };

  const isCorrect = quizQuestion.options.find(o => o.id === selectedAnswer)?.isCorrect;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <DialogTitle className="text-xl font-semibold text-foreground">
                Mini-Game: Array Methods
              </DialogTitle>
              <p className="text-sm text-muted-foreground">+15 XP on correct answer</p>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-4">
          {/* Question */}
          <p className="text-base font-medium text-foreground mb-6">
            {quizQuestion.question}
          </p>

          {/* Options */}
          <div className="space-y-3">
            {quizQuestion.options.map((option) => {
              const isSelected = selectedAnswer === option.id;
              const showCorrect = hasSubmitted && option.isCorrect;
              const showIncorrect = hasSubmitted && isSelected && !option.isCorrect;
              
              return (
                <button
                  key={option.id}
                  onClick={() => !hasSubmitted && setSelectedAnswer(option.id)}
                  disabled={hasSubmitted}
                  className={`
                    w-full p-4 rounded-lg border text-left transition-all duration-200
                    ${!hasSubmitted && isSelected 
                      ? 'border-primary bg-primary/10' 
                      : !hasSubmitted 
                        ? 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50' 
                        : ''
                    }
                    ${showCorrect ? 'border-secondary bg-secondary/10' : ''}
                    ${showIncorrect ? 'border-destructive bg-destructive/10' : ''}
                    ${hasSubmitted && !showCorrect && !showIncorrect ? 'opacity-50' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-sm font-medium text-foreground uppercase">
                        {option.id}
                      </span>
                      <span className="text-foreground">{option.text}</span>
                    </div>
                    {showCorrect && <CheckCircle2 className="h-5 w-5 text-secondary" />}
                    {showIncorrect && <XCircle className="h-5 w-5 text-destructive" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result feedback */}
          {hasSubmitted && (
            <div className={`mt-6 p-4 rounded-lg ${isCorrect ? 'bg-secondary/10 border border-secondary/30' : 'bg-destructive/10 border border-destructive/30'}`}>
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={`text-sm font-medium ${isCorrect ? 'text-secondary' : 'text-destructive'}`}>
                    {isCorrect ? 'Correct! +15 XP earned!' : 'Not quite right'}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {quizQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            {!hasSubmitted ? (
              <>
                <Button variant="outline" onClick={handleClose} className="flex-1">
                  Cancel
                </Button>
                <Button 
                  variant="glow" 
                  onClick={handleSubmit} 
                  disabled={!selectedAnswer}
                  className="flex-1"
                >
                  Submit Answer
                </Button>
              </>
            ) : (
              <Button variant="glow" onClick={handleClose} className="w-full">
                {isCorrect ? 'Continue Learning' : 'Try Again Later'}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
