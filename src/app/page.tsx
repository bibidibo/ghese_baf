import Link from 'next/link';
import { Wifi, WifiOff, Users, Pencil, LogIn } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-purple-100 p-4">
      <div className="absolute top-4 left-4">
        <Button asChild variant="ghost">
          <Link href="/login">
            ورود مدیر <LogIn className="mr-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-primary drop-shadow-lg">
          قصه باف
        </h1>
        <p className="text-muted-foreground text-lg mt-2">با هم داستان‌های خنده‌دار بسازید!</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <Wifi className="text-accent" />
              حالت آنلاین
            </CardTitle>
            <CardDescription>با دوستانتان به صورت همزمان بازی کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">به یک لابی با حداکثر ۵ بازیکن بپیوندید و با پاسخ‌های خنده‌دار یک داستان ببافید.</p>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              <Link href="/online">
                <Users className="ml-2 h-5 w-5" /> بازی آنلاین
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <WifiOff className="text-accent" />
              حالت آفلاین
            </CardTitle>
            <CardDescription>روی یک دستگاه بازی کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">گوشی را بچرخانید و یکی یکی به سوالات پاسخ دهید. بازیکن آخر نتیجه خنده‌دار را می‌خواند!</p>
            <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
              <Link href="/offline">
                <Pencil className="ml-2 h-5 w-5" /> بازی آفلاین
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <footer className="mt-12 text-center text-muted-foreground">
        <p>یک بازی جنون خلاقانه.</p>
      </footer>
    </div>
  );
}
