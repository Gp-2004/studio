'use server';
/**
 * @fileOverview Provides book suggestions based on a user's profile information.
 *
 * - suggestBooksBasedOnProfile - A function that suggests books based on user profile details.
 * - SuggestBooksBasedOnProfileInput - The input type for the suggestBooksBasedOnProfile function.
 * - SuggestBooksBasedOnProfileOutput - The return type for the suggestBooksBasedOnProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBooksBasedOnProfileInputSchema = z.object({
  courses: z
    .string()
    .describe('List of courses the student is currently taking.'),
  preferences: z
    .string()
    .describe('The book preferences of the student, e.g., genres, authors.'),
});
export type SuggestBooksBasedOnProfileInput = z.infer<
  typeof SuggestBooksBasedOnProfileInputSchema
>;

const SuggestedBookSchema = z.object({
  title: z.string().describe('The title of the suggested book.'),
  author: z.string().describe('The author of the suggested book.'),
  reason: z.string().describe('A brief reason why this book is recommended for the student.'),
});

const SuggestBooksBasedOnProfileOutputSchema = z.object({
  suggestedBooks: z
    .array(SuggestedBookSchema)
    .describe(
      'A list of book titles relevant to the student based on their courses and preferences.'
    ),
});
export type SuggestBooksBasedOnProfileOutput = z.infer<
  typeof SuggestBooksBasedOnProfileOutputSchema
>;

export async function suggestBooksBasedOnProfile(
  input: SuggestBooksBasedOnProfileInput
): Promise<SuggestBooksBasedOnProfileOutput> {
  return suggestBooksBasedOnProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBooksBasedOnProfilePrompt',
  input: {schema: SuggestBooksBasedOnProfileInputSchema},
  output: {schema: SuggestBooksBasedOnProfileOutputSchema},
  prompt: `You are a helpful assistant that suggests books to students based on their courses and preferences to help them find academic and leisure books quickly.

  Suggest 3 to 5 books that are relevant to the student's courses and align with their stated preferences. For each book, provide a title, author, and a short reason for the recommendation.

  Courses: {{{courses}}}
  Preferences: {{{preferences}}}`,
});

const suggestBooksBasedOnProfileFlow = ai.defineFlow(
  {
    name: 'suggestBooksBasedOnProfileFlow',
    inputSchema: SuggestBooksBasedOnProfileInputSchema,
    outputSchema: SuggestBooksBasedOnProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
