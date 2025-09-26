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

const SuggestBooksBasedOnProfileOutputSchema = z.object({
  suggestedBooks: z
    .string()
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
  prompt: `You are a helpful assistant that suggests books to students based on their courses and preferences.

  Suggest books that are relevant to the student's courses and align with their stated preferences.

  Courses: {{{courses}}}
  Preferences: {{{preferences}}}

  Suggested Books:`,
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
