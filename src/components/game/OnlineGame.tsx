'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateStory } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { StoryDisplay } from './StoryDisplay';
import { Loader2, Wand2 } from 'lucide-react';

const questions = [
  { name: 'answer1', prompt: 'چه کسی؟', placeholder: 'مثلا: یک فلامینگوی شیک' },
  { name: 'answer2', prompt: 'کجا؟', placeholder: 'مثلا: در یک کتابخانه' },
  { name: 'answer3', prompt: 'با چه کسی؟', placeholder: 'مثلا: با یک کارآگاه در حال حل یک پرونده' },
  { name: 'answer4', prompt: 'چگونه؟', placeholder: 'مثلا: با سوء ظن' },
  { name: 'answer5', prompt: 'چه اتفاقی افتاد؟', placeholder: 'مثلا: آنها کتاب گمشده را پیدا کردند' },
];

const formSchema = z.object({
  answer1: z.string().min(1, 'این فیلد الزامی است.'),
  answer2: z.string().min(1, 'این فیلد الزامی است.'),
  answer3: z.string().min(1, 'این فیلد الزامی است.'),
  answer4: z.string().min(1, 'این فیلد الزامی است.'),
  answer5: z.string().min(1, 'این فیلد الزامی است.'),
});

type FormData = z.infer<typeof formSchema>;

export function OnlineGame() {
  const [story, setStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      answer1: '',
      answer2: '',
      answer3: '',
      answer4: '',
      answer5: '',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    const answers = Object.values(values);
    const result = await generateStory(answers);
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
    form.reset();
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

  return (
    <Card className="w-full max-w-4xl shadow-xl animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">بیایید یک داستان ببافیم</CardTitle>
        <CardDescription>تمام قسمت‌ها را پر کنید تا داستان خود را بسازید. این کار با دوستان سرگرم‌کننده‌تر است!</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {questions.slice(0, 4).map(q => (
                <FormField
                  key={q.name}
                  control={form.control}
                  name={q.name as keyof FormData}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">{q.prompt}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={q.placeholder}
                          className="min-h-[100px] resize-none focus-visible:ring-accent"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <div className="flex justify-center pt-0">
              <div className="w-full sm:w-1/2">
                <FormField
                  control={form.control}
                  name={questions[4].name as keyof FormData}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">{questions[4].prompt}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={questions[4].placeholder}
                          className="min-h-[100px] resize-none focus-visible:ring-accent"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
              <Wand2 className="ml-2 h-5 w-5" />
              ساخت داستان
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
