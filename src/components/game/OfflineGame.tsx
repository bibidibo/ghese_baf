'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { generateStory } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { StoryDisplay } from './StoryDisplay';
import { ArrowRight, Loader2, Wand2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const questions = [
  { prompt: "What?", placeholder: "e.g., A fluffy cat" },
  { prompt: "Where?", placeholder: "e.g., On the moon" },
  { prompt: "With whom?", placeholder: "e.g., With a group of singing aliens" },
  { prompt: "How?", placeholder: "e.g., Gracefully" },
  { prompt: "What happened?", placeholder: "e.g., They hosted a disco party" },
];

export function OfflineGame() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(''));
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [story, setStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    if (!currentAnswer.trim()) {
      toast({
        title: 'Oops!',
        description: 'Please provide an answer before moving on.',
        variant: 'destructive',
      });
      return;
    }
    const newAnswers = [...answers];
    newAnswers[step] = currentAnswer;
    setAnswers(newAnswers);
    setCurrentAnswer('');
    setStep(step + 1);
  };

  const handleGenerate = async () => {
     if (!currentAnswer.trim()) {
      toast({
        title: 'Oops!',
        description: 'Please provide an answer for the last question.',
        variant: 'destructive',
      });
      return;
    }
    const finalAnswers = [...answers];
    finalAnswers[step] = currentAnswer;
    
    setIsLoading(true);
    const result = await generateStory(finalAnswers);
    setIsLoading(false);

    if (result.success && result.sentence) {
      setStory(result.sentence);
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Something went wrong.',
        variant: 'destructive',
      });
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers(Array(questions.length).fill(''));
    setCurrentAnswer('');
    setStory(null);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl text-center p-8 bg-card/80 backdrop-blur-sm">
        <Loader2 className="h-16 w-16 animate-spin mx-auto text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">Weaving your story...</p>
      </Card>
    );
  }

  if (story) {
    return <StoryDisplay story={story} onReset={handleReset} />;
  }

  const progressPercentage = ((step) / questions.length) * 100;

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">Question {step + 1} of {questions.length}</CardTitle>
        <CardDescription>Pass the device to the next person!</CardDescription>
        <Progress value={progressPercentage} className="w-full mt-2" />
      </CardHeader>
      <CardContent>
        <label htmlFor="answer" className="text-2xl font-semibold mb-4 block">
          {questions[step].prompt}
        </label>
        <Textarea
          id="answer"
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder={questions[step].placeholder}
          className="min-h-[120px] text-lg focus-visible:ring-accent"
          autoFocus
        />
      </CardContent>
      <CardFooter>
        {step < questions.length - 1 ? (
          <Button onClick={handleNext} className="w-full" size="lg">
            Next Question <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        ) : (
          <Button onClick={handleGenerate} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
            <Wand2 className="mr-2 h-5 w-5" />
            Generate Story
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
