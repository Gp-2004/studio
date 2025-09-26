
'use server';
/**
 * @fileOverview Finds book matches for a user based on a specific book request.
 *
 * - findBookRequestMatches - Finds trade or buy/sell matches for a user's request.
 * - FindBookRequestMatchesInput - The input type for the findBookRequestMatches function.
 * - FindBookRequestMatchesOutput - The return type for the findBookRequestMatches function.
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
  theirBook: BookSchema.describe('The book they are offering that matches my request.'),
  seller: SellerSchema.describe('The user offering the book.'),
});

const FindBookRequestMatchesInputSchema = z.object({
    requestedBookTitle: z.string().describe("The title of the book the user is requesting."),
});
export type FindBookRequestMatchesInput = z.infer<typeof FindBookRequestMatchesInputSchema>;

const FindBookRequestMatchesOutputSchema = z.object({
  matches: z.array(MatchSchema).describe('A list of potential book matches for the request.'),
  requestedBookTitle: z.string().describe("The title of the book the user requested."),
});
export type FindBookRequestMatchesOutput = z.infer<typeof FindBookRequestMatchesOutputSchema>;

export async function findBookRequestMatches(
  input: FindBookRequestMatchesInput
): Promise<FindBookRequestMatchesOutput> {
  return findBookRequestMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findBookRequestMatchesPrompt',
  input: { schema: FindBookRequestMatchesInputSchema },
  output: { schema: FindBookRequestMatchesOutputSchema },
  prompt: `You are a book matching expert for a peer-to-peer book exchange platform. Your task is to find matches for a specific user request.

  The user is requesting the book: "{{requestedBookTitle}}".

  Here is the relevant data. Do not invent any data.

  My User ID: user-1 (This is the requester)
  My Books available for trade:
  - "Organic Chemistry" by Paula Yurkanis Bruice (ID: 1, imageId: 'book-1')

  All Available Books from other users:
  1. Book ID: 2, Title: "Introduction to Algorithms", Author: "T. Cormen", imageId: "book-2", Seller ID: user-2 (Jane Doe, avatarId: 'user-avatar-2'). This user's wishlist includes "Organic Chemistry".
  2. Book ID: 5, Title: "A Brief History of Time", Author: "Stephen Hawking", imageId: "book-5", Seller ID: user-3 (John Smith, avatarId: 'user-avatar-3'). This user does not have a wishlist, they only want to sell.

  Your task: Check if any of the "All Available Books" match the user's requested title, "{{requestedBookTitle}}".
  - If the requested book's title exactly matches an available book, generate a match.
    - If the seller of the matched book wants one of "My Books", create a 'trade' match.
    - Otherwise, create a 'buy-sell' match where 'myBook' is null.
  - If no available books match the requested title, return an empty array for "matches".
  - Always include the original "requestedBookTitle" in the output.

  Your generated output must be a valid JSON object following the provided schema.
  `,
});

const findBookRequestMatchesFlow = ai.defineFlow(
  {
    name: 'findBookRequestMatchesFlow',
    inputSchema: FindBookRequestMatchesInputSchema,
    outputSchema: FindBookRequestMatchesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
