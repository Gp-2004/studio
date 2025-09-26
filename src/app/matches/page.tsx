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
  findBookMatches,
  FindBookMatchesOutput,
} from '@/ai/flows/find-book-matches';
import { Loader2, MessageSquare, Repeat, Wand2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MatchesPage() {
  const [matches, setMatches] = useState<FindBookMatchesOutput['matches']>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      setIsLoading(true);
      try {
        // This input would be dynamically generated based on the logged-in user
        // and data from a database in a real application.
        const mockInput = {
          myUserId: 'user-1',
          myWishlist: [
            { id: 'wishlist-1', bookId: '2', title: 'Introduction to Algorithms', author: 'T. Cormen' },
            { id: 'wishlist-2', bookId: '5', title: 'A Brief History of Time', author: 'Stephen Hawking' }
          ],
          myTradeableBooks: [
            { id: '1', title: 'Organic Chemistry', author: 'Paula Yurkanis Bruice', imageId: 'book-1' }
          ],
          allAvailableBooks: [
            { id: '2', title: 'Introduction to Algorithms', author: 'T. Cormen', imageId: 'book-2', sellerId: 'user-2' },
            { id: '5', title: 'A Brief History of Time', author: 'Stephen Hawking', imageId: 'book-5', sellerId: 'user-3' }
          ],
          allUsers: [
            { id: 'user-1', name: 'Alex Johnson', avatarId: 'user-avatar-1', wishlistBookIds: ['2', '5']},
            { id: 'user-2', name: 'Jane Doe', avatarId: 'user-avatar-2', wishlistBookIds: ['1']},
            { id: 'user-3', name: 'John Smith', avatarId: 'user-avatar-3', wishlistBookIds: []}
          ]
        };
        const result = await findBookMatches(mockInput);
        setMatches(result.matches);
      } catch (error) {
        console.error('Failed to get matches:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMatches();
  }, []);

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold">Your Book Matches</h1>
        <p className="text-muted-foreground mt-1">
          AI-powered trades and deals based on your wishlist and available books.
        </p>
      </div>

      {isLoading ? (
        <Card className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">Finding matches...</p>
        </Card>
      ) : matches.length === 0 ? (
        <Card className="text-center p-12">
          <Wand2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <CardTitle className="mt-4">No Matches Found</CardTitle>
          <CardDescription className="mt-2">
            We couldn't find any matches right now.
          </CardDescription>
          <Button asChild className="mt-4">
            <Link href="/wishlist">Update Your Wishlist</Link>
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
                          ? 'Wants to trade with you'
                          : 'Is selling a book you want'}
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
                        <p className="font-semibold mb-2">You Have</p>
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
                        <p className="font-semibold mb-2">You Want</p>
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
                        <p className="font-semibold mb-2">You Want</p>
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
