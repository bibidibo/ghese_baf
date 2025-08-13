import { OfflineGame } from '@/components/game/OfflineGame';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-purple-100 p-4">
      <div className="absolute top-4 left-4">
        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>
      <header className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground drop-shadow-lg">Offline Mode</h1>
        <p className="text-muted-foreground text-lg mt-2">Pass the device and build your story!</p>
      </header>
      <OfflineGame />
    </div>
  );
}
