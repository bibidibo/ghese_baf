import Link from 'next/link';
import { Wifi, WifiOff, Users, Pencil } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-purple-100 p-4">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-primary drop-shadow-lg">
          Story Weaver
        </h1>
        <p className="text-muted-foreground text-lg mt-2">Create hilarious stories together!</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <Wifi className="text-accent" />
              Online Mode
            </CardTitle>
            <CardDescription>Play with friends in real-time.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">Join a lobby with up to 5 players and weave a story one hilarious answer at a time.</p>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              <Link href="/online">
                <Users className="mr-2 h-5 w-5" /> Play Online
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <WifiOff className="text-accent" />
              Offline Mode
            </CardTitle>
            <CardDescription>Play on a single device.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">Pass the phone around and answer questions one by one. The last player reads the funny result!</p>
            <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
              <Link href="/offline">
                <Pencil className="mr-2 h-5 w-5" /> Play Offline
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <footer className="mt-12 text-center text-muted-foreground">
        <p>A game of creative madness.</p>
      </footer>
    </div>
  );
}
