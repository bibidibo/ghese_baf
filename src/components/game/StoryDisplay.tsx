'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PartyPopper, RotateCcw } from 'lucide-react';

interface StoryDisplayProps {
  story: string;
  onReset: () => void;
}

export function StoryDisplay({ story, onReset }: StoryDisplayProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl animate-in fade-in zoom-in-95 duration-500 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-2xl font-headline">
          <PartyPopper className="w-8 h-8 text-primary" />
          داستان خنده‌دار شما!
        </CardTitle>
      </CardHeader>
      <CardContent>
        <blockquote className="text-lg md:text-xl p-6 bg-purple-100/50 rounded-lg border border-primary/30 min-h-[150px] flex items-center justify-center text-center italic">
          {story}
        </blockquote>
        <Button onClick={onReset} className="w-full mt-6" size="lg">
          <RotateCcw className="ml-2 h-5 w-5" />
          بازی دوباره
        </Button>
      </CardContent>
    </Card>
  );
}
