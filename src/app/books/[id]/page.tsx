
'use client';

import React, { Suspense, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Package, User, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { books } from '@/lib/books';

function BookDetailClientPage({ id }: { id: string }) {
  const book = books.find((b) => b.id === id);

  if (!book) {
    notFound();
  }

  const bookImage = PlaceHolderImages.find((p) => p.id === book.imageId);
  const sellerAvatar = PlaceHolderImages.find(
    (p) => p.id === book.seller.avatarId
  );

  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <div className="md:col-span-1">
        {bookImage && (
          <Card className="overflow-hidden sticky top-24">
            <div className="relative aspect-[2/3] w-full">
              <Image
                src={bookImage.imageUrl}
                alt={`Cover of ${book.title}`}
                data-ai-hint={bookImage.imageHint}
                fill
                className="object-cover"
              />
            </div>
          </Card>
        )}
      </div>
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <Badge>{book.condition}</Badge>
                <CardTitle className="text-4xl font-headline mt-2">
                  {book.title}
                </CardTitle>
                <CardDescription className="text-lg mt-1">
                  by {book.author}
                </CardDescription>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-4xl font-bold font-headline text-primary">
                  ${book.price.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">plus shipping</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button
              size="lg"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link href={`/shipping?bookId=${book.id}`}>
                <Package className="mr-2 h-5 w-5" />
                Buy & Ship
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Book Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>{book.description}</p>
            <Separator />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">Edition:</span> {book.edition}
              </div>
              <div>
                <span className="font-semibold">ISBN:</span> {book.isbn}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">About the Seller</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              {sellerAvatar && (
                <AvatarImage
                  src={sellerAvatar.imageUrl}
                  alt={book.seller.name}
                  data-ai-hint={sellerAvatar.imageHint}
                />
              )}
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-lg">{book.seller.name}</p>
              <p className="text-muted-foreground text-sm">
                {book.seller.course}
              </p>
              <p className="text-muted-foreground text-sm">
                Member since {book.seller.memberSince}
              </p>
            </div>
            <Button variant="outline" asChild className="ml-auto">
              <Link href="#">View Profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const resolvedParams = use(Promise.resolve(params));
  return (
    <AppShell>
      <Suspense fallback={
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      }>
        <BookDetailClientPage id={resolvedParams.id} />
      </Suspense>
    </AppShell>
  );
}
