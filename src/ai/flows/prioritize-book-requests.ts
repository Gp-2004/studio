'use server';
/**
 * @fileOverview Prioritizes book requests based on a first-come, first-served basis.
 *
 * - prioritizeBookRequests - Determines the order of users for a highly requested book.
 * - PrioritizeBookRequestsInput - The input type for the prioritizeBookRequests function.
 * - PrioritizeBookRequestsOutput - The return type for the prioritizeBookRequests function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RequestSchema = z.object({
  requesterName: z.string().describe("The name of the student requesting the book."),
  requestDate: z.string().describe("The date the student requested the book (YYYY-MM-DD)."),
});

const PrioritizeBookRequestsInputSchema = z.object({
  bookTitle: z.string().describe("The title of the book in demand."),
  author: z.string().describe("The author of the book."),
  requests: z.array(RequestSchema).describe("A list of requests for the book."),
});
export type PrioritizeBookRequestsInput = z.infer<
  typeof PrioritizeBookRequestsInputSchema
>;

const QueueItemSchema = z.object({
  requesterName: z.string().describe("The name of the student requesting the book."),
  requestDate: z.string().describe("The date the student requested the book."),
  status: z.string().describe("The current status for this person in the queue (e.g., 'Receives book first', 'Next in line')."),
  note: z.string().describe("An explanatory note about their position in the queue."),
});

const PrioritizedQueueSchema = z.object({
  bookTitle: z.string().describe("The title of the book in demand."),
  author: z.string().describe("The author of the book."),
  queue: z.array(QueueItemSchema).describe("An ordered list of requesters for the book."),
});

const PrioritizeBookRequestsOutputSchema = z.object({
  prioritizedQueues: z.array(PrioritizedQueueSchema),
});

export type PrioritizeBookRequestsOutput = z.infer<
  typeof PrioritizeBookRequestsOutputSchema
>;

export async function prioritizeBookRequests(
  input: PrioritizeBookRequestsInput
): Promise<PrioritizeBookRequestsOutput> {
  return prioritizeBookRequestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeBookRequestsPrompt',
  input: { schema: PrioritizeBookRequestsInputSchema },
  output: { schema: PrioritizeBookRequestsOutputSchema },
  prompt: `You are a university library's automated queue management system. Your job is to handle requests for high-demand books in a fair, first-come, first-served manner.

  Here is the data for book requests. Do not invent any data.

  Book to manage: "{{bookTitle}}" by "{{author}}"

  Requests Received:
  {{#each requests}}
  - Requester: "{{requesterName}}", Request Date: "{{requestDate}}"
  {{/each}}

  Your task is to create a prioritized queue for this book.
  - The student who requested the book earliest gets it first.
  - The book is loaned for a standard period of 14 days. After that, it is offered to the next person in the queue.
  - Generate a status and a clear note for each person in the queue.

  Your generated output must be a valid JSON object following the provided schema.
  `,
});

const prioritizeBookRequestsFlow = ai.defineFlow(
  {
    name: 'prioritizeBookRequestsFlow',
    inputSchema: PrioritizeBookRequestsInputSchema,
    outputSchema: PrioritizeBookRequestsOutputSchema,
  },
  async (input) => {
     // In a real app, this data would come from a database.
     // For now, we are simulating it.
    const MOCK_INPUT = {
      bookTitle: "Introduction to Algorithms",
      author: "T. Cormen",
      requests: [
        { requesterName: "Charlie Davis", requestDate: "2024-07-20" },
        { requesterName: "Alice Williams", requestDate: "2024-07-18" },
        { requesterName: "Bob Miller", requestDate: "2024-07-22" },
      ]
    };
    const { output } = await prompt(MOCK_INPUT);
    return output!;
  }
);
