'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { generateStory } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { StoryDisplay } from './StoryDisplay';
import { ArrowLeft, Loader2, Hand, Wand2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const questions = [
  { prompt: "چه کسی؟", placeholder: "مثلا: یک گربه پشمالو" },
  { prompt: "کجا؟", placeholder: "مثلا: روی ماه" },
  { prompt: "با چه کسی؟", placeholder: "مثلا: با گروهی از بیگانگان آوازخوان" },
  { prompt: "چگونه؟", placeholder: "مثلا: با وقار" },
  { prompt: "چه اتفاقی افتاد؟", placeholder: "مثلا: آنها یک مهمانی دیسکو برگزار کردند" },
];

export function OfflineGame() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(''));
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [story, setStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isHandoff, setIsHandoff] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    if (!currentAnswer.trim()) {
      toast({
        title: 'اوه!',
        description: 'لطفا قبل از ادامه یک پاسخ ارائه دهید.',
        variant: 'destructive',
      });
      return;
    }
    const newAnswers = [...answers];
    newAnswers[step] = currentAnswer;
    setAnswers(newAnswers);
    setCurrentAnswer('');
    setIsHandoff(true);
  };

  const handleStartNextTurn = () => {
    setIsHandoff(false);
    setStep(step + 1);
  };

  const handleGenerate = async () => {
     if (!currentAnswer.trim()) {
      toast({
        title: 'اوه!',
        description: 'لطفا برای آخرین سوال پاسخی ارائه دهید.',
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
        title: 'خطا',
        description: result.error || 'مشکلی پیش آمد.',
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
    setIsHandoff(false);
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl text-center p-8 bg-card/80 backdrop-blur-sm">
        <Loader2 className="h-16 w-16 animate-spin mx-auto text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">در حال بافتن داستان شما...</p>
      </Card>
    );
  }

  if (story) {
    return <StoryDisplay story={story} onReset={handleReset} />;
  }

  if (isHandoff) {
    return (
        <Card className="w-full max-w-2xl shadow-xl animate-in fade-in duration-500 text-center">
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-primary">نفر بعدی!</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <Hand className="w-24 h-24 text-accent" />
                <p className="text-lg text-muted-foreground">دستگاه را به بازیکن بعدی بدهید.</p>
                <p className="font-bold">تقلب نکنید و جواب قبلی را نبینید!</p>
            </CardContent>
            <CardFooter>
                <Button onClick={handleStartNextTurn} className="w-full" size="lg">
                    من آماده‌ام!
                </Button>
            </CardFooter>
        </Card>
    )
  }

  const progressPercentage = ((step) / questions.length) * 100;

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">سوال {step + 1} از {questions.length}</CardTitle>
        <CardDescription>پاسخ خود را بنویسید و دستگاه را به نفر بعدی بدهید!</CardDescription>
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
            سوال بعدی <ArrowLeft className="mr-2 h-5 w-5" />
          </Button>
        ) : (
          <Button onClick={handleGenerate} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
            <Wand2 className="mr-2 h-5 w-5" />
            ساخت داستان
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
