'use client';

import Image from 'next/image';
import { AppShell } from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

// Mock data
const books = [
  {
    id: '1',
    title: 'Quantum Physics for Beginners',
    author: 'Carl J. Pratt',
    price: 25.0,
    condition: 'Used - Good',
    imageId: 'book-1',
    isbn: '978-0123456789',
  },
  {
    id: '2',
    title: 'Introduction to Algorithms',
    author: 'T. Cormen',
    price: 60.0,
    condition: 'New',
    imageId: 'book-2',
    isbn: '978-0262033848',
  },
  {
    id: '3',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    price: 15.0,
    condition: 'Used - Worn',
    imageId: 'book-3',
    isbn: '978-0618640157',
  },
  {
    id: '4',
    title: 'Astrophysics for People in a Hurry',
    author: 'Neil deGrasse Tyson',
    price: 12.5,
    condition: 'Like New',
    imageId: 'book-4',
    isbn: '978-0393609394',
  },
  {
    id: '5',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    price: 10.0,
    condition: 'Used - Good',
    imageId: 'book-5',
    isbn: '978-0553380163',
  },
  {
    id: '6',
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    price: 85.0,
    condition: 'Like New',
    imageId: 'book-6',
    isbn: '978-1285741550',
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell onSearchChange={setSearchQuery}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h1 className="text-3xl font-headline font-bold">Available Books</h1>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search books..."
            className="w-full appearance-none bg-background pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredBooks.map((book) => {
          const bookImage = PlaceHolderImages.find(
            (p) => p.id === book.imageId
          );
          return (
            <Card
              key={book.id}
              className="group flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="p-0">
                <div className="relative aspect-[2/3] w-full">
                  {bookImage && (
                    <Image
                      src={bookImage.imageUrl}
                      alt={`Cover of ${book.title}`}
                      data-ai-hint={bookImage.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <Badge variant="secondary" className="text-xs">
                      {book.condition}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-headline leading-tight mb-1 group-hover:text-primary transition-colors">
                  <Link href={`/books/${book.id}`}>{book.title}</Link>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{book.author}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between items-center">
                <p className="text-xl font-bold font-headline text-primary">
                  ${book.price.toFixed(2)}
                </p>
                <Button asChild size="sm">
                  <Link href={`/books/${book.id}`}>View</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
