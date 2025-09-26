'use client';

import { AppShell } from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  prioritizeBookRequests,
  PrioritizeBookRequestsOutput,
} from '@/ai/flows/prioritize-book-requests';
import { Loader2, Library, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function LibraryQueuePage() {
  const [queues, setQueues] =
    useState<PrioritizeBookRequestsOutput['prioritizedQueues']>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQueue = async () => {
      setIsLoading(true);
      try {
        const mockInput = {
          bookTitle: 'Introduction to Algorithms',
          author: 'T. Cormen',
          requests: [
            { requesterName: 'Charlie Davis', requestDate: '2024-07-20' },
            { requesterName: 'Alice Williams', requestDate: '2024-07-18' },
            { requesterName: 'Bob Miller', requestDate: '2024-07-22' },
          ],
        };
        const result = await prioritizeBookRequests(mockInput);
        setQueues(result.prioritizedQueues);
      } catch (error) {
        console.error('Failed to get library queue:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQueue();
  }, []);

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Library className="h-8 w-8" />
          Book Request Queue
        </h1>
        <p className="text-muted-foreground mt-1">
          Prioritized list for high-demand books based on request date.
        </p>
      </div>

      {isLoading ? (
        <Card className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">
            Organizing book queues...
          </p>
        </Card>
      ) : queues.length === 0 ? (
        <Card className="text-center p-12">
          <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <CardTitle className="mt-4">No Active Queues</CardTitle>
          <CardDescription className="mt-2">
            There are currently no books with a waiting list.
          </CardDescription>
        </Card>
      ) : (
        <div className="space-y-8">
          {queues.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className='font-headline'>{item.bookTitle}</CardTitle>
                <CardDescription>by {item.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Priority</TableHead>
                      <TableHead>Requester</TableHead>
                      <TableHead>Request Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {item.queue.map((person, personIndex) => (
                      <TableRow key={personIndex}>
                        <TableCell className="font-medium">
                          #{personIndex + 1}
                        </TableCell>
                        <TableCell>{person.requesterName}</TableCell>
                        <TableCell>{person.requestDate}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              personIndex === 0 ? 'default' : 'secondary'
                            }
                          >
                            {person.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground text-sm">
                          {person.note}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
