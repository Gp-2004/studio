'use client';

import { useState, FormEvent, useEffect, useRef } from 'react';
import { AppShell } from '@/components/app-shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Loader2, Search, Send } from 'lucide-react';
import Link from 'next/link';
import { generateChatReply } from '@/ai/flows/generate-chat-reply';

const conversations = [
  {
    id: 1,
    name: 'Jane Doe',
    lastMessage: 'Is the book still available?',
    time: '10:42 AM',
    unread: 2,
    active: true,
    avatarId: 'user-avatar-2',
  },
  {
    id: 2,
    name: 'John Smith',
    lastMessage: 'Great, I can meet you at the library.',
    time: 'Yesterday',
    unread: 0,
    active: false,
    avatarId: 'user-avatar-3',
  },
];

const initialMessages = [
  {
    from: 'other' as const,
    text: 'Hi! I saw you listed "Introduction to Algorithms". Is it still available?',
  },
  { from: 'me' as const, text: 'Hey Jane! Yes, it is.' },
  { from: 'other' as const, text: 'Awesome! Is the price negotiable?' },
  {
    from: 'me' as const,
    text: "I could do $55. It's in perfect condition, no highlighting or notes.",
  },
  {
    from: 'other' as const,
    text: 'That sounds fair. Can we meet up tomorrow on campus?',
  },
];

type Message = {
  from: 'me' | 'other';
  text: string;
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || isReplying) return;

    const userMessage: Message = { from: 'me', text: newMessage };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setNewMessage('');
    setIsReplying(true);

    try {
      // Simulate typing delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const result = await generateChatReply({ history: updatedMessages });
      const replyMessage: Message = { from: 'other', text: result.reply };
      setMessages((prevMessages) => [...prevMessages, replyMessage]);
    } catch (error) {
      console.error('Failed to get reply:', error);
      const errorMessage: Message = {
        from: 'other',
        text: 'Sorry, I am having trouble responding right now.',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsReplying(false);
    }
  };

  return (
    <AppShell>
      <div className="h-[calc(100vh-120px)] grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Card className="md:col-span-1 lg:col-span-1 h-full flex flex-col">
          <CardHeader className="p-4 border-b">
            <h2 className="text-2xl font-headline">Inbox</h2>
            <div className="relative mt-2">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages" className="pl-8" />
            </div>
          </CardHeader>
          <ScrollArea className="flex-grow">
            <CardContent className="p-0">
              {conversations.map((convo) => {
                const avatar = PlaceHolderImages.find(
                  (p) => p.id === convo.avatarId
                );
                return (
                  <Link
                    href="#"
                    key={convo.id}
                    className={cn(
                      'flex items-start gap-4 p-4 hover:bg-accent/50 transition-colors',
                      convo.active && 'bg-accent/50'
                    )}
                  >
                    <Avatar className="h-10 w-10 border">
                      {avatar && (
                        <AvatarImage
                          src={avatar.imageUrl}
                          alt={convo.name}
                          data-ai-hint={avatar.imageHint}
                        />
                      )}
                      <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow truncate">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold">{convo.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {convo.time}
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground truncate">
                          {convo.lastMessage}
                        </p>
                        {convo.unread > 0 && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                            {convo.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </CardContent>
          </ScrollArea>
        </Card>

        <Card className="md:col-span-2 lg:col-span-3 h-full flex flex-col">
          <CardHeader className="p-4 border-b flex-row items-center gap-4">
            <Avatar className="h-10 w-10 border">
              <AvatarImage
                src={
                  PlaceHolderImages.find((p) => p.id === 'user-avatar-2')
                    ?.imageUrl
                }
                alt="Jane Doe"
                data-ai-hint="student"
              />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-headline">Jane Doe</h2>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
          </CardHeader>
          <ScrollArea className="flex-grow p-4 space-y-4" ref={scrollAreaRef}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-end gap-2',
                  msg.from === 'me' ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.from === 'other' && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={
                        PlaceHolderImages.find((p) => p.id === 'user-avatar-2')
                          ?.imageUrl
                      }
                    />
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-xs md:max-w-md rounded-lg px-4 py-2',
                    msg.from === 'me'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted rounded-bl-none'
                  )}
                >
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {isReplying && (
              <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={
                      PlaceHolderImages.find((p) => p.id === 'user-avatar-2')
                        ?.imageUrl
                    }
                  />
                </Avatar>
                <div className="max-w-xs md:max-w-md rounded-lg px-4 py-2 bg-muted rounded-bl-none">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </ScrollArea>
          <div className="p-4 border-t">
            <form className="relative" onSubmit={handleSendMessage}>
              <Input
                placeholder="Type your message..."
                className="pr-12 h-12"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                disabled={isReplying}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute top-1/2 right-2 -translate-y-1/2 bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isReplying}
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
