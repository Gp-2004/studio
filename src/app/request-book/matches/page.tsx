
'use client';

import { AppShell } from '@/components/app-shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  FindBookRequestMatchesOutput,
} from '@/ai/flows/find-book-request-matches';
import { Loader2, MessageSquare, Repeat, Search, Wand2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function RequestMatchesPage() {
  const [result, setResult] = useState<FindBookRequestMatchesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('bookRequestMatches');
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
        <AppShell>
            <div className="flex items-center justify-center p-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="ml-4 text-muted-foreground">Checking for matches...</p>
            </div>
        </AppShell>
    )
  }

  if (!result) {
    return (
         <AppShell>
            <Card className="text-center p-12">
                <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <CardTitle className="mt-4">No Request Found</CardTitle>
                <CardDescription className="mt-2">
                    It looks like you haven't made a book request yet.
                </CardDescription>
                <Button asChild className="mt-4">
                    <Link href="/request-book">Request a Book</Link>
                </Button>
            </Card>
        </AppShell>
    )
  }

  const { matches, requestedBookTitle } = result;

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold">Matches for "{requestedBookTitle}"</h1>
        <p className="text-muted-foreground mt-1">
          Here are the available copies we found for your request.
        </p>
      </div>

      {matches.length === 0 ? (
        <Card className="text-center p-12">
          <Wand2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <CardTitle className="mt-4">No Matches Found</CardTitle>
          <CardDescription className="mt-2">
            Sorry, we couldn't find any available copies of "{requestedBookTitle}" right now. We'll keep looking and notify you.
          </CardDescription>
           <Button asChild className="mt-4" variant="outline">
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {matches.map((match) => {
            const theirBookImage = PlaceHolderImages.find(
              (p) => p.id === match.theirBook.imageId
            );
            const myBookImage = match.myBook
              ? PlaceHolderImages.find((p) => p.id === match.myBook.imageId)
              : null;
            const userAvatar = PlaceHolderImages.find(
              (p) => p.id === match.seller.avatarId
            );

            return (
              <Card key={match.id}>
                <CardHeader className="flex-row items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      {userAvatar && (
                        <AvatarImage
                          src={userAvatar.imageUrl}
                          alt={match.seller.name}
                        />
                      )}
                      <AvatarFallback>
                        {match.seller.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{match.seller.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {match.type === 'trade'
                          ? 'Wants to trade'
                          : 'Is selling'}
                      </p>
                    </div>
                  </div>
                  <Button>
                    <MessageSquare className="mr-2 h-4 w-4" /> Message{' '}
                    {match.seller.name}
                  </Button>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 bg-muted/50 p-6 rounded-lg">
                  {myBookImage && match.myBook ? (
                    <>
                      {/* Your Book */}
                      <div className="text-center">
                        <p className="font-semibold mb-2">You Can Trade</p>
                        <div className="relative w-32 h-48 rounded overflow-hidden shadow-md">
                          <Image
                            src={myBookImage.imageUrl}
                            alt={match.myBook.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm mt-2 max-w-32 truncate">
                          {match.myBook.title}
                        </p>
                      </div>

                      <Repeat className="h-8 w-8 text-primary my-4 md:my-0" />

                      {/* Their Book */}
                      <div className="text-center">
                        <p className="font-semibold mb-2">To Get</p>
                        <div className="relative w-32 h-48 rounded overflow-hidden shadow-md">
                          <Image
                            src={theirBookImage!.imageUrl}
                            alt={match.theirBook.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm mt-2 max-w-32 truncate">
                          {match.theirBook.title}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Their Book (Buy/Sell) */}
                      <div className="text-center">
                        <p className="font-semibold mb-2">Available to Buy</p>
                        <div className="relative w-32 h-48 rounded overflow-hidden shadow-md">
                          <Image
                            src={theirBookImage!.imageUrl}
                            alt={match.theirBook.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm mt-2 max-w-32 truncate">
                          {match.theirBook.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Offered by {match.seller.name}
                        </p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
