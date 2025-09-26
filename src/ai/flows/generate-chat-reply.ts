'use server';
/**
 * @fileOverview Generates a chat reply based on the conversation history.
 *
 * - generateChatReply - Generates a reply from the "other" user in a chat.
 * - GenerateChatReplyInput - The input type for the generateChatReply function.
 * - GenerateChatReplyOutput - The return type for the generateChatReply function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MessageSchema = z.object({
  from: z.enum(['me', 'other']),
  text: z.string(),
});

const GenerateChatReplyInputSchema = z.object({
  history: z.array(MessageSchema).describe('The chat history so far.'),
});
export type GenerateChatReplyInput = z.infer<
  typeof GenerateChatReplyInputSchema
>;

const GenerateChatReplyOutputSchema = z.object({
  reply: z.string().describe('The generated reply from the other user.'),
});
export type GenerateChatReplyOutput = z.infer<
  typeof GenerateChatReplyOutputSchema
>;

export async function generateChatReply(
  input: GenerateChatReplyInput
): Promise<GenerateChatReplyOutput> {
  return generateChatReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatReplyPrompt',
  input: { schema: GenerateChatReplyInputSchema },
  output: { schema: GenerateChatReplyOutputSchema },
  prompt: `You are participating in a conversation on a book-swapping platform. Your name is Jane Doe. The user's name is Alex. You are messaging Alex about the book "Introduction to Algorithms".

  Here is the conversation history so far:
  {{#each history}}
  {{#if from.me}}Alex: {{text}}{{/if}}
  {{#if from.other}}Jane: {{text}}{{/if}}
  {{/each}}

  Based on this history, generate a natural, brief, and relevant reply from Jane's perspective.
  `,
});

const generateChatReplyFlow = ai.defineFlow(
  {
    name: 'generateChatReplyFlow',
    inputSchema: GenerateChatReplyInputSchema,
    outputSchema: GenerateChatReplyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({
      history: input.history.map((message) => ({
        ...message,
        from: {
          me: message.from === 'me',
          other: message.from === 'other',
        },
      })),
    });
    return output!;
  }
);
