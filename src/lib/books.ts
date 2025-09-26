export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  condition: string;
  imageId: string;
  description: string;
  edition: string;
  isbn: string;
  seller: {
    name: string;
    avatarId: string;
    memberSince: string;
    course: string;
  };
};

// Mock data for books
export const books: Book[] = [
  {
    id: '1',
    title: 'Quantum Physics for Beginners',
    author: 'Carl J. Pratt',
    price: 25.0,
    condition: 'Used - Good',
    imageId: 'book-1',
    description:
      'A comprehensive yet accessible guide to the complex world of quantum physics. This book is perfect for students and enthusiasts alike who want to grasp the fundamental concepts without getting bogged down in heavy mathematics.',
    edition: '3rd Edition',
    isbn: '978-0123456789',
    seller: {
      name: 'Jane Doe',
      avatarId: 'user-avatar-2',
      memberSince: '2023',
      course: 'Physics Major',
    },
  },
  {
    id: '2',
    title: 'Introduction to Algorithms',
    author: 'T. Cormen',
    price: 60.0,
    condition: 'New',
    imageId: 'book-2',
    description:
      'The bible of algorithms. A must-have for any serious computer science student. Covers data structures, algorithms, and their analysis.',
    edition: '4th Edition',
    isbn: '978-0262033848',
    seller: {
      name: 'John Smith',
      avatarId: 'user-avatar-3',
      memberSince: '2022',
      course: 'Computer Science',
    },
  },
  {
    id: '3',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    price: 15.0,
    condition: 'Used - Worn',
    imageId: 'book-3',
    description:
      'The epic fantasy novel that started it all. Follow Frodo on his journey to destroy the One Ring. This copy has seen some love but is perfectly readable.',
    edition: 'Paperback',
    isbn: '978-0618640157',
    seller: {
      name: 'Emily White',
      avatarId: 'user-avatar-2',
      memberSince: '2024',
      course: 'Literature',
    },
  },
  {
    id: '4',
    title: 'Astrophysics for People in a Hurry',
    author: 'Neil deGrasse Tyson',
    price: 12.5,
    condition: 'Like New',
    imageId: 'book-4',
    description:
      'A witty and concise journey through the cosmos. Perfect for anyone who wants to understand the universe without a PhD in astrophysics.',
    edition: 'Hardcover',
    isbn: '978-0393609394',
    seller: {
      name: 'Michael Brown',
      avatarId: 'user-avatar-3',
      memberSince: '2023',
      course: 'Physics',
    },
  },
  {
    id: '5',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    price: 10.0,
    condition: 'Used - Good',
    imageId: 'book-5',
    description:
      "A landmark book in popular science. Hawking's classic exploration of the big questions about the universe.",
    edition: '2nd Edition',
    isbn: '978-0553380163',
    seller: {
      name: 'Sarah Davis',
      avatarId: 'user-avatar-2',
      memberSince: '2023',
      course: 'Astronomy',
    },
  },
  {
    id: '6',
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    price: 85.0,
    condition: 'Like New',
    imageId: 'book-6',
    description:
      'The go-to textbook for university-level calculus. This edition is pristine and ready for a new semester.',
    edition: '8th Edition',
    isbn: '978-1285741550',
    seller: {
      name: 'David Wilson',
      avatarId: 'user-avatar-3',
      memberSince: '2022',
      course: 'Mathematics',
    },
  },
];
