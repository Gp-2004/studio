import { AppShell } from '@/components/app-shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, MessageSquare, Repeat } from 'lucide-react';
import Image from 'next/image';

const matches = [
  {
    id: 1,
    myBook: { title: 'Organic Chemistry', imageId: 'book-1' },
    theirBook: { title: 'Introduction to Algorithms', imageId: 'book-2' },
    user: { name: 'Jane Doe', avatarId: 'user-avatar-2' },
    type: 'direct-match', // You want their book, they want your book
  },
  {
    id: 2,
    myBook: null, // You are just looking to buy
    theirBook: { title: 'A Brief History of Time', imageId: 'book-5' },
    user: { name: 'John Smith', avatarId: 'user-avatar-3' },
    type: 'buy-sell',
  },
];

export default function MatchesPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold">Your Book Matches</h1>
        <p className="text-muted-foreground mt-1">
          We found potential trades and deals based on your wishlist and
          available books.
        </p>
      </div>

      <div className="space-y-6">
        {matches.map((match) => {
          const theirBookImage = PlaceHolderImages.find(
            (p) => p.id === match.theirBook.imageId
          );
          const myBookImage = match.myBook
            ? PlaceHolderImages.find((p) => p.id === match.myBook.imageId)
            : null;
          const userAvatar = PlaceHolderImages.find(
            (p) => p.id === match.user.avatarId
          );

          return (
            <Card key={match.id}>
              <CardHeader className="flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    {userAvatar && (
                      <AvatarImage src={userAvatar.imageUrl} alt={match.user.name} />
                    )}
                    <AvatarFallback>{match.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{match.user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {match.type === 'direct-match'
                        ? 'Wants to trade with you'
                        : 'Is selling a book you want'}
                    </p>
                  </div>
                </div>
                <Button>
                  <MessageSquare className="mr-2 h-4 w-4" /> Message{' '}
                  {match.user.name}
                </Button>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 bg-muted/50 p-6 rounded-lg">
                {myBookImage ? (
                  <>
                    {/* Your Book */}
                    <div className="text-center">
                      <p className="font-semibold mb-2">You Have</p>
                      <div className="relative w-32 h-48 rounded overflow-hidden shadow-md">
                        <Image
                          src={myBookImage.imageUrl}
                          alt={match.myBook!.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="text-sm mt-2 max-w-32 truncate">
                        {match.myBook!.title}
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
                    <p className="text-lg font-headline">You're looking for...</p>
                    <ArrowRight className="h-8 w-8 text-muted-foreground" />
                    <div className="text-center">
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
                        Offered by {match.user.name}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
