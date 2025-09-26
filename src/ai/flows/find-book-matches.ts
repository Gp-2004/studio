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

const FindBookMatchesInputSchema = z.object({
  myUserId: z.string(),
  myWishlist: z.array(z.object({ id: z.string(), bookId: z.string(), title: z.string(), author: z.string() })),
  myTradeableBooks: z.array(BookSchema),
  allAvailableBooks: z.array(BookSchema.extend({ sellerId: z.string() })),
  allUsers: z.array(z.object({ id: z.string(), name: z.string(), avatarId: z.string(), wishlistBookIds: z.array(z.string())})),
});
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

  My User ID: {{myUserId}}
  My Wishlist:
  {{#each myWishlist}}
  - "{{title}}" by {{author}} (ID: {{id}}, Book ID: {{bookId}})
  {{/each}}

  My Books available for trade:
  {{#each myTradeableBooks}}
  - "{{title}}" by {{author}} (ID: {{id}}, imageId: '{{imageId}}')
  {{/each}}

  All Available Books from other users:
  {{#each allAvailableBooks}}
  - Book ID: {{id}}, Title: "{{title}}", Author: "{{author}}", imageId: "{{imageId}}", Seller ID: {{sellerId}}.
  {{/each}}

  All Users:
  {{#each allUsers}}
    - User ID: {{id}}, Name: {{name}}, Avatar ID: {{avatarId}}. This user's wishlist includes book IDs: {{#each wishlistBookIds}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}.
  {{/each}}


  Based on this data, generate matches.
  - A 'trade' match occurs when I want a book they have, and they want a book I have.
  - A 'buy-sell' match occurs when I want a book they have, but they don't want any of my books (or I have no books to trade).

  Your generated output must be a valid JSON object following the provided schema.
  - To create a valid match, you must find the seller of the book from the 'All Users' list and use their details.
  `,
});

const findBookMatchesFlow = ai.defineFlow(
  {
    name: 'findBookMatchesFlow',
    inputSchema: FindBookMatchesInputSchema,
    outputSchema: FindBookMatchesOutputSchema,
  },
  async (input) => {
    // In a real app, this data would come from a database.
    // For now, we are simulating it.
    const MOCK_INPUT = {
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

    const { output } = await prompt(MOCK_INPUT);
    return output!;
  }
);
