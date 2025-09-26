'use client';

import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookPlus, Heart, Search, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const initialWishlist = [
  {
    id: '1',
    title: 'Introduction to Algorithms',
    author: 'T. Cormen',
    imageId: 'book-2',
  },
  {
    id: '2',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    imageId: 'book-5',
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRemove = (id: string) => {
    setWishlist(wishlist.filter((book) => book.id !== id));
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 text-center">
          <Heart
            className="mx-auto h-12 w-12 text-pink-500"
            strokeWidth={1.5}
          />
          <h1 className="text-3xl font-headline font-bold mt-4">Your Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            Add books you want to read or need for your courses. We'll notify
            you when they become available.
          </p>
        </div>
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Find a book to add..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="w-full sm:w-auto">
                <BookPlus className="mr-2" /> Add to Wishlist
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {wishlist.length > 0 ? (
              <ul className="divide-y divide-border">
                {wishlist.map((book) => {
                  const bookImage = PlaceHolderImages.find(
                    (p) => p.id === book.imageId
                  );
                  return (
                    <li key={book.id} className="flex items-center gap-4 py-4">
                      {bookImage && (
                        <div className="relative h-24 w-16 rounded overflow-hidden shadow">
                          <Image
                            src={bookImage.imageUrl}
                            alt={book.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-grow">
                        <p className="font-semibold">{book.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {book.author}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemove(book.id)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-5 w-5" />
                        <span className="sr-only">Remove</span>
                      </Button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>Your wishlist is empty.</p>
                <p className="text-sm">
                  Use the search bar above to find and add books.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
