'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { generateStory } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { StoryDisplay } from './StoryDisplay';
import { Loader2, Wand2, Users } from 'lucide-react';

const allQuestions = [
  { prompt: 'چه کسی؟', placeholder: 'مثلا: یک فلامینگوی شیک' },
  { prompt: 'کجا؟', placeholder: 'مثلا: در یک کتابخانه' },
  { prompt: 'با چه کسی؟', placeholder: 'مثلا: با یک کارآگاه در حال حل یک پرونده' },
  { prompt: 'چگونه؟', placeholder: 'مثلا: با سوء ظن' },
  { prompt: 'چه اتفاقی افتاد؟', placeholder: 'مثلا: آنها کتاب گمشده را پیدا کردند' },
];

const fakeAnswers = [
  'یک فضانورد گیج',
  'در یک مهمانی چای زیر آب',
  'با یک ربات شاعر',
  'به طرز مشکوکی',
  'آنها یک مسابقه رقص برگزار کردند',
];

export function OnlineGame() {
  const [story, setStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [isWaiting, setIsWaiting] = useState(false);
  const { toast } = useToast();

  const userQuestionIndex = useMemo(() => {
    return Math.floor(Math.random() * allQuestions.length);
  }, []);

  const userQuestion = allQuestions[userQuestionIndex];

  async function handleSubmit() {
    if (!userAnswer.trim()) {
      toast({
        title: 'اوه!',
        description: 'لطفا قبل از ادامه یک پاسخ ارائه دهید.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsWaiting(true);

    // Simulate other players answering
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsLoading(true);
    setIsWaiting(false);

    const finalAnswers = [...fakeAnswers];
    finalAnswers[userQuestionIndex] = userAnswer;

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
  }

  const handleReset = () => {
    setStory(null);
    setIsLoading(false);
    setIsWaiting(false);
    setUserAnswer('');
    // The userQuestionIndex will be re-rolled on next game automatically
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl text-center p-8 bg-card/80 backdrop-blur-sm">
        <Loader2 className="h-16 w-16 animate-spin mx-auto text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">در حال بافتن شاهکار شما...</p>
      </Card>
    );
  }
  
  if (story) {
    return <StoryDisplay story={story} onReset={handleReset} />;
  }

  if (isWaiting) {
    return (
      <Card className="w-full max-w-2xl text-center p-8 bg-card/80 backdrop-blur-sm">
        <Users className="h-16 w-16 animate-pulse mx-auto text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">عالی! منتظر پاسخ بقیه بازیکنان هستیم...</p>
        <div className="w-full bg-muted rounded-full h-2.5 mt-4">
          <div className="bg-primary h-2.5 rounded-full w-1/2 animate-pulse"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl shadow-xl animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">نوبت شماست!</CardTitle>
        <CardDescription>به سوال زیر پاسخ دهید. بقیه سوالات توسط بازیکنان دیگر پاسخ داده می‌شود.</CardDescription>
      </CardHeader>
      <CardContent>
        <label htmlFor="answer" className="text-2xl font-semibold mb-4 block">
          {userQuestion.prompt}
        </label>
        <Textarea
          id="answer"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder={userQuestion.placeholder}
          className="min-h-[120px] text-lg focus-visible:ring-accent"
          autoFocus
        />
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
            <Wand2 className="ml-2 h-5 w-5" />
            ارسال پاسخ و ساخت داستان
        </Button>
      </CardFooter>
    </Card>
  );
}
