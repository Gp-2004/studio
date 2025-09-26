'use client';

import { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  suggestBooksBasedOnProfile,
  SuggestBooksBasedOnProfileInput,
} from '@/ai/flows/book-suggestion-based-on-profile';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SuggestionsPage() {
  const [courses, setCourses] = useState('Computer Science, History of Art');
  const [preferences, setPreferences] = useState(
    'Classic literature, textbooks on algorithms, and books about Renaissance painters.'
  );
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setSuggestions(null);
    const input: SuggestBooksBasedOnProfileInput = { courses, preferences };
    try {
      const result = await suggestBooksBasedOnProfile(input);
      setSuggestions(result.suggestedBooks);
    } catch (error) {
      console.error('Failed to get suggestions:', error);
      setSuggestions(
        "Sorry, I couldn't generate suggestions at this time. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <Wand2 className="mx-auto h-12 w-12 text-accent" strokeWidth={1.5} />
          <h1 className="text-3xl font-headline font-bold mt-4">
            Book Suggestion Tool
          </h1>
          <p className="text-muted-foreground mt-2">
            Let our AI assistant recommend books based on your courses and
            interests.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Details</CardTitle>
            <CardDescription>
              Tell us what you're studying and what you like to read.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="courses">Courses / Major</Label>
              <Input
                id="courses"
                value={courses}
                onChange={(e) => setCourses(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="preferences">Book Preferences</Label>
              <Textarea
                id="preferences"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
              />
            </div>
            <Button
              onClick={handleGetSuggestions}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Suggestions
            </Button>
          </CardContent>
        </Card>

        {(isLoading || suggestions) && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">
                AI-Powered Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-4">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="h-6 w-2/3" />
                </div>
              )}
              {suggestions && (
                <ul className="list-disc list-inside space-y-2">
                  {suggestions.split(',').map((book, index) => (
                    <li key={index} className="text-md">
                      {book.trim()}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
