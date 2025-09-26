import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookOpen } from 'lucide-react';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');

  return (
    <div className="relative min-h-screen w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center text-white p-4">
        <header className="absolute top-0 left-0 right-0 p-4 sm:p-6">
          <div className="flex items-center justify-start">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-2xl font-headline font-bold ml-2">BookSwap</h1>
          </div>
        </header>

        <main className="flex flex-col items-center justify-center flex-grow">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold drop-shadow-lg">
            Exchange Books, Expand Minds
          </h2>
          <p className="mt-4 max-w-2xl text-lg sm:text-xl text-primary-foreground/90 drop-shadow">
            Stop buying expensive textbooks. Find students on campus to trade
            with, and save your money for more important things... like coffee.
          </p>
          <div className="mt-8 flex gap-4">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/dashboard">Get Started</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-black"
            >
              <Link href="#">Learn More</Link>
            </Button>
          </div>
        </main>

        <footer className="absolute bottom-0 left-0 right-0 p-4 text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} BookSwap. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
