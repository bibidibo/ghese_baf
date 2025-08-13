import { OnlineGame } from '@/components/game/OnlineGame';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OnlinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-blue-100 p-4">
       <div className="absolute top-4 left-4">
        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>
      <header className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground drop-shadow-lg">Online Mode</h1>
        <p className="text-muted-foreground text-lg mt-2">Combine your wits to create a story!</p>
      </header>
      <OnlineGame />
    </div>
  );
}
