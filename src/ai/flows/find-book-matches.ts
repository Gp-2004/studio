'use server';
/**
 * @fileOverview Finds book matches for a user based on their wishlist and other users' available books.
 *
 * - findBookMatches - Finds trade or buy/sell matches for a user.
 * - FindBookMatchesInput - The input type for the findBookMatches function (currently empty).
 * - FindBookMatchesOutput - The return type for the findBookMatches function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BookSchema = z.object({
  id: z.string().describe('Unique identifier for the book.'),
  title: z.string().describe('Title of the book.'),
  author: z.string().describe('Author of the book.'),
  imageId: z.string().describe('ID for the placeholder image of the book cover.'),
});

const SellerSchema = z.object({
  id: z.string().describe('Unique identifier for the seller.'),
  name: z.string().describe("Seller's name."),
  avatarId: z.string().describe("ID for the seller's avatar image."),
});

const MatchSchema = z.object({
  id: z.number().describe('Unique identifier for the match.'),
  type: z.enum(['trade', 'buy-sell']).describe('Type of match: direct trade or buy/sell transaction.'),
  myBook: BookSchema.nullable().describe('The book I am offering for trade. Null if it is a buy/sell match.'),
  theirBook: BookSchema.describe('The book they are offering that is on my wishlist.'),
  seller: SellerSchema.describe('The user offering the book.'),
});

const FindBookMatchesInputSchema = z.object({});
export type FindBookMatchesInput = z.infer<typeof FindBookMatchesInputSchema>;

const FindBookMatchesOutputSchema = z.object({
  matches: z.array(MatchSchema).describe('A list of potential book matches.'),
});
export type FindBookMatchesOutput = z.infer<typeof FindBookMatchesOutputSchema>;

export async function findBookMatches(
  input: FindBookMatchesInput
): Promise<FindBookMatchesOutput> {
  return findBookMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findBookMatchesPrompt',
  input: { schema: FindBookMatchesInputSchema },
  output: { schema: FindBookMatchesOutputSchema },
  prompt: `You are a book matching expert for a peer-to-peer book exchange platform. Your task is to find matches between the current user's ("my") wishlist and books other users have listed for sale or trade.

  Here is the relevant data. Do not invent any data.

  My User ID: user-1
  My Wishlist:
  - "Introduction to Algorithms" by T. Cormen (ID: wishlist-1, Book ID: 2)
  - "A Brief History of Time" by Stephen Hawking (ID: wishlist-2, Book ID: 5)

  My Books available for trade:
  - "Organic Chemistry" by Paula Yurkanis Bruice (ID: 1, imageId: 'book-1')

  All Available Books from other users:
  1. Book ID: 2, Title: "Introduction to Algorithms", Author: "T. Cormen", imageId: "book-2", Seller ID: user-2 (Jane Doe, avatarId: 'user-avatar-2'). This user's wishlist includes "Organic Chemistry".
  2. Book ID: 5, Title: "A Brief History of Time", Author: "Stephen Hawking", imageId: "book-5", Seller ID: user-3 (John Smith, avatarId: 'user-avatar-3'). This user does not have a wishlist, they only want to sell.

  Based on this data, generate matches.
  - A 'trade' match occurs when I want a book they have, and they want a book I have.
  - A 'buy-sell' match occurs when I want a book they have, but they don't want any of my books (or I have no books to trade).

  Your generated output must be a valid JSON object following the provided schema. Ensure all fields are correctly populated based *only* on the data provided above.
  - For the 'trade' match, 'myBook' should be "Organic Chemistry" and 'theirBook' should be "Introduction to Algorithms".
  - For the 'buy-sell' match, 'myBook' should be null.
  `,
});

const findBookMatchesFlow = ai.defineFlow(
  {
    name: 'findBookMatchesFlow',
    inputSchema: FindBookMatchesInputSchema,
    outputSchema: FindBookMatchesOutputSchema,
  },
  async () => {
    const { output } = await prompt({});
    return output!;
  }
);
