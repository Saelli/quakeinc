'use client';
import { useState } from 'react';
import { Bot, Loader2, MessageSquare, Send, User, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from './ui/sheet';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { aiChatSupport } from '@/ai/flows/ai-chat-support';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await aiChatSupport({ question: input });
      const { answer, isResolved } = response;
      
      let assistantMessage = answer;
      if (!isResolved) {
        assistantMessage += "\n\nI'm sorry I couldn't fully resolve your question. For more help, please fill out our contact form.";
      }
      
      setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('AI Chat Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to get a response from the assistant. Please try again.',
        variant: 'destructive',
      });
      setMessages(messages); // Revert to previous messages
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        className="fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90"
        size="icon"
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare className="h-7 w-7" />
        <span className="sr-only">Open Chat</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col max-w-[360px] h-[480px] top-auto bottom-20 right-4 rounded-xl border p-0 overflow-hidden shadow-2xl">
          <SheetHeader className="bg-primary text-primary-foreground p-4">
            <SheetTitle className="flex items-center gap-2 font-headline">
              <Bot />
              AI Support Chat
            </SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1">
            <div className="space-y-4 p-4">
              <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border-2 border-primary">
                      <AvatarFallback className="bg-primary-foreground text-primary">
                          <Bot size={20} />
                      </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg bg-muted p-3 text-sm">
                      <p>Hello! How can I help you today?</p>
                  </div>
              </div>
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-3',
                    message.role === 'user' && 'justify-end'
                  )}
                >
                  {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8 border-2 border-primary">
                      <AvatarFallback className="bg-primary-foreground text-primary">
                        <Bot size={20} />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] whitespace-pre-wrap rounded-lg p-3 text-sm shadow-sm',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                     {message.content.includes("contact form") ? (
                        <>
                          <p>I'm sorry I couldn't fully resolve your question. For more help, please{' '}
                          <Link href="/contact" className="underline" onClick={() => setIsOpen(false)}>
                            fill out our contact form
                          </Link>.</p>
                        </>
                      ) : (
                        <p>{message.content}</p>
                      )}
                  </div>
                   {message.role === 'user' && (
                    <Avatar className="h-8 w-8 border-2 border-muted">
                      <AvatarFallback>
                        <User size={20}/>
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border-2 border-primary">
                    <AvatarFallback className="bg-primary-foreground text-primary">
                      <Bot size={20} />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg bg-muted p-3 text-sm">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 bg-background border-t">
            <form
              className="flex w-full items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <Input
                className="bg-muted border-muted-foreground/20"
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
