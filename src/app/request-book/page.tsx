
'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RequestBookPage() {
  const [date, setDate] = useState<Date>();

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-headline">
              Request a Book
            </CardTitle>
            <CardDescription>
              Need a book urgently? Fill out the form below and we'll notify
              users who might have it.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <CardTitle className="text-xl font-headline mt-4 border-b pb-2">
                Your Details
              </CardTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="e.g., Alex Johnson" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department / Major</Label>
                  <Input id="department" placeholder="e.g., Computer Science" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="student-id">Student ID</Label>
                  <Input id="student-id" placeholder="e.g., 12345678" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="needed-by">Date Needed</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !date && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <CardTitle className="text-xl font-headline mt-8 border-b pb-2">
                Book Details
              </CardTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="title">Book Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Introduction to Algorithms"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input id="author" placeholder="e.g., Thomas H. Cormen" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="isbn">ISBN (Optional)</Label>
                  <Input id="isbn" placeholder="e.g., 978-0262033848" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="e.g., 'Any edition is fine', 'Need it for an exam on Friday'"
                  rows={3}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" size="lg">
                  Submit Request
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
